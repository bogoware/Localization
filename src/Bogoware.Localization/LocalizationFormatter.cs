using System.Collections.Concurrent;
using System.Globalization;
using System.Reflection;
using System.Text.RegularExpressions;
using Microsoft.Extensions.Logging;

namespace Bogoware.Localization;

/// <summary>
/// Unified formatter with resolution chain for <see cref="ILocalizable"/> and arbitrary values.
/// </summary>
public class LocalizationFormatter(
    ILocalizationRegistry registry,
    IServiceProvider serviceProvider,
    ILogger<LocalizationFormatter>? logger = null)
    : ILocalizationFormatter
{
    /// <inheritdoc />
    public string Format(ILocalizable value, CultureInfo? culture = null)
    {
        return FormatCore(value, culture ?? CultureInfo.CurrentUICulture,
            new HashSet<object>(ReferenceEqualityComparer.Instance));
    }

    /// <inheritdoc />
    public string Format<T>(T value, CultureInfo? culture = null)
    {
        // 1. If it's an ILocalizable, delegate
        if (value is ILocalizable ls)
        {
            return FormatCore(ls, culture ?? CultureInfo.CurrentUICulture,
                new HashSet<object>(ReferenceEqualityComparer.Instance));
        }

        culture ??= CultureInfo.CurrentUICulture;

        // 2. DI provider for runtime type
        if (value is not null)
        {
            var runtimeType = value.GetType();
            var diResult = TryFormatViaDiProvider(runtimeType, value, culture);
            if (diResult is not null)
            {
                if (logger is not null)
                    Log.ResolvedVia(logger, runtimeType.FullName ?? "unknown", "DI provider (generic)");
                return diResult;
            }
        }

        // 3. ToString fallback + warning
        var result = value?.ToString() ?? "";
        if (logger is not null)
            Log.FallbackUsed(logger, value?.GetType().FullName ?? "null");
        return result;
    }

    /// <summary>
    /// Formats <paramref name="value"/> through the resolution chain. <paramref name="ancestors"/> holds the values
    /// being formatted, from the outermost to the one that contains this: a value found among them is a cycle, while
    /// the same instance in two sibling properties is not.
    /// </summary>
    private string FormatCore(ILocalizable value, CultureInfo culture, HashSet<object> ancestors)
    {
        if (!ancestors.Add(value))
            throw new LocalizationFormattingException(
                $"Circular reference detected while formatting type '{value.GetType().FullName}'. " +
                "Ensure your ILocalizable object graph does not contain cycles.",
                value.GetType());

        try
        {
            return Resolve(value, culture, ancestors);
        }
        finally
        {
            ancestors.Remove(value);
        }
    }

    private string Resolve(ILocalizable value, CultureInfo culture, HashSet<object> ancestors)
    {
        var runtimeType = value.GetType();
        var typeName = runtimeType.FullName!;

        if (logger is not null)
            Log.ResolvingLocalization(logger, typeName, culture.Name);

        // 1. Self-provider
        if (value is ILocalizationProvider selfProvider)
        {
            if (logger is not null)
                Log.ResolvedVia(logger, typeName, "self-provider");
            return selfProvider.Localize(culture);
        }

        // 2. DI provider for runtime type
        var diResult = TryFormatViaDiProvider(runtimeType, value, culture);
        if (diResult is not null)
        {
            if (logger is not null)
                Log.ResolvedVia(logger, typeName, "DI provider");
            return diResult;
        }

        // 3. Registry template
        var fqdn = typeName;
        if (registry.TryGetTemplate(fqdn, culture, out var template))
        {
            if (logger is not null)
                Log.ResolvedVia(logger, typeName, "registry template");
            return FormatTemplate(template, value, culture, ancestors);
        }

        // 4. Fallback
        if (logger is not null)
            Log.FallbackUsed(logger, typeName);
        return BuildFallback(value, culture, ancestors);
    }

    private static readonly ConcurrentDictionary<Type, MethodInfo> _localizeMethodCache = new();

    private static readonly Regex Placeholder = new(@"\{([^{}]+)\}", RegexOptions.CultureInvariant);

    private string? TryFormatViaDiProvider(Type runtimeType, object value, CultureInfo culture)
    {
        var providerType = typeof(ILocalizationProvider<>).MakeGenericType(runtimeType);
        var provider = serviceProvider.GetService(providerType);
        if (provider is null) return null;

        var localizeMethod = _localizeMethodCache.GetOrAdd(providerType, t =>
            t.GetMethod(nameof(ILocalizationProvider<object>.Localize))
            ?? throw new LocalizationFormattingException(
                $"The localization provider type '{t.FullName}' does not expose a 'Localize' method.", t));

        try
        {
            return (string)localizeMethod.Invoke(provider, [value, culture])!;
        }
        catch (TargetInvocationException ex) when (ex.InnerException is not null)
        {
            throw new LocalizationFormattingException(
                $"The localization provider for type '{runtimeType.FullName}' threw an exception during formatting.",
                ex.InnerException, runtimeType);
        }
    }

    /// <summary>
    /// Replaces <c>{PropertyName}</c> placeholders in a template with values from the source object.
    /// </summary>
    /// <param name="template">The format template containing <c>{PropertyName}</c> placeholders.</param>
    /// <param name="source">The object whose public instance properties supply placeholder values.</param>
    /// <param name="culture">The culture to use when recursively formatting nested <see cref="ILocalizable"/> values.</param>
    /// <param name="ancestors">The values being formatted around this one, to detect circular references.</param>
    /// <returns>The template with all matching placeholders replaced by property values.</returns>
    /// <remarks>
    /// Properties named <c>Message</c> are excluded from substitution. Only public readable
    /// instance properties are considered. Unmatched placeholders are left as-is, and so is a value
    /// that looks like a placeholder.
    /// If a property value implements <see cref="ILocalizable"/>, it is formatted recursively
    /// through the full resolution chain instead of calling <see cref="object.ToString()"/>.
    /// Circular <see cref="ILocalizable"/> references throw <see cref="LocalizationFormattingException"/>.
    /// </remarks>
    private string FormatTemplate(string template, object source, CultureInfo culture, HashSet<object> ancestors)
    {
        // A property that hides an inherited one comes first: it is the one that counts.
        var props = source.GetType()
            .GetProperties(BindingFlags.Public | BindingFlags.Instance)
            .Where(p => p.Name != "Message" && p.CanRead)
            .DistinctBy(p => p.Name)
            .ToDictionary(p => p.Name);
        var values = new Dictionary<string, string>();

        // One pass over the template: the text of a value is never searched for placeholders.
        return Placeholder.Replace(template, match =>
        {
            var name = match.Groups[1].Value;
            if (!props.TryGetValue(name, out var prop))
                return match.Value;
            if (!values.TryGetValue(name, out var formatted))
                values[name] = formatted = FormatValue(prop.GetValue(source), culture, ancestors);
            return formatted;
        });
    }

    private string FormatValue(object? value, CultureInfo culture, HashSet<object> ancestors)
        => value is ILocalizable localizable
            ? FormatCore(localizable, culture, ancestors)
            : value?.ToString() ?? "";

    /// <summary>
    /// Produces a fallback string in the form <c>TypeName(Prop=val, ...)</c>.
    /// </summary>
    /// <param name="source">The object to describe.</param>
    /// <param name="culture">The culture to use when recursively formatting nested <see cref="ILocalizable"/> values.</param>
    /// <param name="ancestors">The values being formatted around this one, to detect circular references.</param>
    /// <returns>A diagnostic-style string representation.</returns>
    /// <remarks>
    /// Only public instance properties declared directly on the source type are included
    /// (<see cref="BindingFlags.DeclaredOnly"/>), excluding any property named <c>Message</c>.
    /// If no properties match, the type name alone is returned.
    /// If a property value implements <see cref="ILocalizable"/>, it is formatted recursively
    /// through the full resolution chain instead of calling <see cref="object.ToString()"/>.
    /// Circular <see cref="ILocalizable"/> references throw <see cref="LocalizationFormattingException"/>.
    /// </remarks>
    private string BuildFallback(object source, CultureInfo culture, HashSet<object> ancestors)
    {
        var typeName = source.GetType().Name;
        var props = source.GetType()
            .GetProperties(BindingFlags.Public | BindingFlags.Instance | BindingFlags.DeclaredOnly)
            .Where(p => p.Name != "Message" && p.CanRead);

        var attrs = string.Join(", ",
            props.Select(p => $"{p.Name}={FormatValue(p.GetValue(source), culture, ancestors)}"));
        return attrs.Length > 0 ? $"{typeName}({attrs})" : typeName;
    }
}
