---
title: "JsonLocalizationRegistryBuilder API reference"
description: "API reference for the JsonLocalizationRegistryBuilder class of Bogoware.Localization: Builder for JsonLocalizationRegistry with assembly scanning, file…"
sidebar:
  label: "JsonLocalizationRegistryBuilder"
  order: 99
---


Namespace: Bogoware.Localization

Builder for [JsonLocalizationRegistry](/Localization/api/bogowarelocalizationjsonlocalizationregistry/) with assembly scanning,
 file loading, and duplicate-override logging.

```csharp
public class JsonLocalizationRegistryBuilder
```

Inheritance [Object](https://docs.microsoft.com/en-us/dotnet/api/system.object) → [JsonLocalizationRegistryBuilder](/Localization/api/bogowarelocalizationjsonlocalizationregistrybuilder/)<br>
Attributes [NullableContextAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.nullablecontextattribute), [NullableAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.nullableattribute)

**Remarks:**

All `Add*` methods are fluent and return the builder for chaining.
 When the same FQDN key appears in multiple sources, the last-loaded value wins,
 enabling downstream assemblies or files to override upstream templates.

## Constructors

### **JsonLocalizationRegistryBuilder(ILogger)**

Builder for [JsonLocalizationRegistry](/Localization/api/bogowarelocalizationjsonlocalizationregistry/) with assembly scanning,
 file loading, and duplicate-override logging.

```csharp
public JsonLocalizationRegistryBuilder(ILogger logger)
```

#### Parameters

`logger` ILogger<br>
Optional logger for diagnostic messages during resource loading.

**Remarks:**

All `Add*` methods are fluent and return the builder for chaining.
 When the same FQDN key appears in multiple sources, the last-loaded value wins,
 enabling downstream assemblies or files to override upstream templates.

## Methods

### **LoadFromJson(String, CultureInfo, String)**

Loads message templates from a JSON or JSONC string for the specified culture.
 Convenience method that delegates to [JsonLocalizationRegistry.LoadFromJson(String, CultureInfo, String)](/Localization/api/bogowarelocalizationjsonlocalizationregistry/#loadfromjsonstring-cultureinfo-string).

```csharp
public JsonLocalizationRegistryBuilder LoadFromJson(string json, CultureInfo culture, string source)
```

#### Parameters

`json` [String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>
A JSON object mapping FQDNs to format template strings.

`culture` [CultureInfo](https://docs.microsoft.com/en-us/dotnet/api/system.globalization.cultureinfo)<br>
The culture these templates belong to.

`source` [String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>
Descriptive source for diagnostic logging.

#### Returns

[JsonLocalizationRegistryBuilder](/Localization/api/bogowarelocalizationjsonlocalizationregistrybuilder/)<br>
This builder instance for fluent chaining.

### **AddFromAssembly(Assembly, String[])**

Scans embedded resources in the given assembly for JSON files matching the provided patterns
 (defaults to `["localized-messages", "error-messages"]`).

```csharp
public JsonLocalizationRegistryBuilder AddFromAssembly(Assembly assembly, String[] patterns)
```

#### Parameters

`assembly` [Assembly](https://docs.microsoft.com/en-us/dotnet/api/system.reflection.assembly)<br>
The assembly whose embedded resources to scan.

`patterns` [String[]](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>
Substring patterns to match against resource names. When empty, defaults to
 `["localized-messages", "error-messages"]`.

#### Returns

[JsonLocalizationRegistryBuilder](/Localization/api/bogowarelocalizationjsonlocalizationregistrybuilder/)<br>
This builder instance for fluent chaining.

**Remarks:**

Embedded resources must follow the naming convention
 `{Namespace}.{pattern}.{culture}.json` (e.g. `MyApp.localized-messages.it.json`).
 Resources without a culture segment are loaded as [CultureInfo.InvariantCulture](https://docs.microsoft.com/en-us/dotnet/api/system.globalization.cultureinfo.invariantculture).

### **AddFromAssemblyTree(Assembly, String[])**

Scans the given assembly and all its transitive referenced assemblies for embedded
 localization resources. Assemblies are loaded in topological order (deepest dependencies
 first, root last), so the root assembly's templates override its dependencies'.

```csharp
public JsonLocalizationRegistryBuilder AddFromAssemblyTree(Assembly root, String[] patterns)
```

#### Parameters

`root` [Assembly](https://docs.microsoft.com/en-us/dotnet/api/system.reflection.assembly)<br>
The root assembly whose dependency tree to scan.

`patterns` [String[]](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>
Substring patterns to match against resource names. When empty, defaults to
 `["localized-messages", "error-messages"]`.

#### Returns

[JsonLocalizationRegistryBuilder](/Localization/api/bogowarelocalizationjsonlocalizationregistrybuilder/)<br>
This builder instance for fluent chaining.

**Remarks:**

System assemblies (`System.*`, `Microsoft.*`, `netstandard`) are excluded
 from scanning. Assemblies that cannot be loaded are silently skipped.

### **AddFromLoadedAssemblies(String[], String[])**

Scans all loaded assemblies in the current AppDomain matching the given name prefixes.
 Assemblies are topologically sorted (dependencies first, dependents override).

```csharp
public JsonLocalizationRegistryBuilder AddFromLoadedAssemblies(String[] prefixes, String[] patterns)
```

#### Parameters

`prefixes` [String[]](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>
Assembly name prefixes to match (e.g. `"MyApp"`).

`patterns` [String[]](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>
Substring patterns to match against resource names. When empty, defaults to
 `["localized-messages", "error-messages"]`.

#### Returns

[JsonLocalizationRegistryBuilder](/Localization/api/bogowarelocalizationjsonlocalizationregistrybuilder/)<br>
This builder instance for fluent chaining.

**Remarks:**

Assemblies are ordered by reference count (ascending), so base libraries are loaded first
 and application-level assemblies can override their templates.

### **AddFromFile(String, CultureInfo)**

Loads a JSON file from the filesystem for the specified culture.

```csharp
public JsonLocalizationRegistryBuilder AddFromFile(string path, CultureInfo culture)
```

#### Parameters

`path` [String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>
The path to the JSON file.

`culture` [CultureInfo](https://docs.microsoft.com/en-us/dotnet/api/system.globalization.cultureinfo)<br>
The culture these templates belong to.

#### Returns

[JsonLocalizationRegistryBuilder](/Localization/api/bogowarelocalizationjsonlocalizationregistrybuilder/)<br>
This builder instance for fluent chaining.

### **AddFromAssemblies(IEnumerable&lt;Assembly&gt;, String[])**

Loads resources from the given assemblies in order (latter overrides earlier).

```csharp
public JsonLocalizationRegistryBuilder AddFromAssemblies(IEnumerable<Assembly> assemblies, String[] patterns)
```

#### Parameters

`assemblies` [IEnumerable&lt;Assembly&gt;](https://docs.microsoft.com/en-us/dotnet/api/system.collections.generic.ienumerable-1)<br>
The assemblies to scan, in order.

`patterns` [String[]](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>
Substring patterns to match against resource names. When empty, uses defaults.

#### Returns

[JsonLocalizationRegistryBuilder](/Localization/api/bogowarelocalizationjsonlocalizationregistrybuilder/)<br>
This builder instance for fluent chaining.

### **Build()**

Builds the [JsonLocalizationRegistry](/Localization/api/bogowarelocalizationjsonlocalizationregistry/) with all loaded templates.

```csharp
public JsonLocalizationRegistry Build()
```

#### Returns

[JsonLocalizationRegistry](/Localization/api/bogowarelocalizationjsonlocalizationregistry/)<br>
A fully populated [JsonLocalizationRegistry](/Localization/api/bogowarelocalizationjsonlocalizationregistry/).
