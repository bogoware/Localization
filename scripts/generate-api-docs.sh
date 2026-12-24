#!/bin/bash
set -e

# Generate API documentation from XML comments using xmldoc2md

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"
DOCS_API_DIR="$ROOT_DIR/website/src/content/docs/api"
# xmldoc2md runs on .NET 8 and cannot load the net10.0 build: always publish and read the net8.0 build.
API_TFM="net8.0"

echo "=== Generating API Documentation ==="

# Ensure dotnet tools are restored
echo "Restoring dotnet tools..."
cd "$ROOT_DIR"
dotnet tool restore

# Publish the library: unlike the build output, the publish folder holds the assemblies it depends
# on (Microsoft.Extensions.*), which xmldoc2md must load to document the types that use them
PUBLISH_DIR="$(mktemp -d)"
trap 'rm -rf "$PUBLISH_DIR"' EXIT
echo "Publishing the $API_TFM build with XML documentation..."
dotnet publish "$ROOT_DIR/src/Bogoware.Localization/Bogoware.Localization.csproj" -c Release -f "$API_TFM" -o "$PUBLISH_DIR"

XML_FILE="$PUBLISH_DIR/Bogoware.Localization.xml"
DLL_FILE="$PUBLISH_DIR/Bogoware.Localization.dll"

if [ ! -f "$XML_FILE" ]; then
    echo "Error: Could not find Bogoware.Localization.xml"
    echo "Make sure the project generates XML documentation on build."
    exit 1
fi

if [ ! -f "$DLL_FILE" ]; then
    echo "Error: Could not find Bogoware.Localization.dll"
    exit 1
fi

echo "Found DLL: $DLL_FILE"

# xmldoc2md drops <see langword="null"/> and leaves a hole in the sentence: write the word as code
sed -E 's#<see langword="([a-z]+)" ?/>#<c>\1</c>#g' "$XML_FILE" > "$XML_FILE.tmp" && mv "$XML_FILE.tmp" "$XML_FILE"

# Every page of the folder is generated: start from an empty folder, so no page of a removed type
# is left behind and no generated page is written over an old one
mkdir -p "$DOCS_API_DIR"
rm -f "$DOCS_API_DIR"/*.md

# Generate markdown documentation; xmldoc2md exits with 0 even when it cannot document a type, so
# read its summary line
echo "Generating markdown from XML documentation..."
GENERATION_LOG="$PUBLISH_DIR/xmldoc2md.log"
dotnet xmldoc2md "$DLL_FILE" -o "$DOCS_API_DIR" --index-page-name index --github-pages | tee "$GENERATION_LOG"
if ! grep -q "^Generation: [0-9]* succeeded, 0 failed" "$GENERATION_LOG"; then
    echo "Error: xmldoc2md could not document every type (see the log above)"
    exit 1
fi

# Add frontmatter to generated files
echo "Adding frontmatter to generated files..."
add_frontmatter() {
    local file="$1"
    local title="$2"
    local position="${3:-99}"

    if [ -f "$file" ]; then
        local temp_file=$(mktemp)
        echo "---" > "$temp_file"
        echo "title: \"$title\"" >> "$temp_file"
        echo "sidebar:" >> "$temp_file"
        echo "  order: $position" >> "$temp_file"
        echo "---" >> "$temp_file"
        echo "" >> "$temp_file"
        cat "$file" >> "$temp_file"
        mv "$temp_file" "$file"
    fi
}

# Turn each generated page's H1 into the front-matter title
for file in "$DOCS_API_DIR"/*.md; do
    if [ -f "$file" ]; then
        filename=$(basename "$file" .md)
        # The index page gets a fixed title and sidebar order
        if [ "$filename" = "index" ]; then
            # Remove the H1 line and add frontmatter: Starlight renders the title as the page's h1
            grep -v "^# " "$file" > "$file.tmp" && mv "$file.tmp" "$file"
            add_frontmatter "$file" "API Reference" 1
        else
            # Extract title from H1 heading in the generated markdown
            h1_line=$(grep -m1 "^# " "$file" || true)
            if [ -n "$h1_line" ]; then
                title="${h1_line#\# }"
                # Decode HTML entities for generic type parameters
                title="${title//&lt;/<}"
                title="${title//&gt;/>}"
            else
                # Fallback to filename-based title
                title="${filename#bogoware.localization.}"
            fi
            # Remove the H1 line — Starlight auto-generates it from frontmatter title
            grep -v "^# " "$file" > "$file.tmp" && mv "$file.tmp" "$file"
            add_frontmatter "$file" "$title"
        fi
        echo "Processed: $filename"
    fi
done

# Titles, descriptions, URLs, links and headings for the site's build checks
node "$SCRIPT_DIR/prepare-api-docs.js"

echo "=== API Documentation Generated ==="
echo "Output directory: $DOCS_API_DIR"
