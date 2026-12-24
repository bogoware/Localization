---
title: "LocalizableJsonOptionsExtensions class"
description: "API reference for the LocalizableJsonOptionsExtensions class of Bogoware.Localization: Extension methods for configuring localized JSON serialization on ."
sidebar:
  label: "LocalizableJsonOptionsExtensions"
  order: 99
---


Namespace: Bogoware.Localization.Serialization

Extension methods for configuring localized JSON serialization
 on .

```csharp
public static class LocalizableJsonOptionsExtensions
```

Inheritance [Object](https://docs.microsoft.com/en-us/dotnet/api/system.object) → [LocalizableJsonOptionsExtensions](/Localization/api/bogowarelocalizationserializationlocalizablejsonoptionsextensions/)<br>
Attributes [ExtensionAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.extensionattribute)

## Methods

### **AddLocalization(JsonSerializerOptions, ILocalizationFormatter, LocalizationSerializationMode, CultureInfo)**

Adds localization support to JSON serialization. Properties are formatted via
 [ILocalizationFormatter](/Localization/api/bogowarelocalizationilocalizationformatter/) based on the selected `mode`.

```csharp
public static JsonSerializerOptions AddLocalization(JsonSerializerOptions options, ILocalizationFormatter formatter, LocalizationSerializationMode mode, CultureInfo culture)
```

#### Parameters

`options` JsonSerializerOptions<br>
The serializer options to configure.

`formatter` [ILocalizationFormatter](/Localization/api/bogowarelocalizationilocalizationformatter/)<br>
The localization formatter to use for converting values to localized strings.

`mode` [LocalizationSerializationMode](/Localization/api/bogowarelocalizationserializationlocalizationserializationmode/)<br>
The serialization mode. Defaults to [LocalizationSerializationMode.Auto](/Localization/api/bogowarelocalizationserializationlocalizationserializationmode/#auto)
 which localizes all [ILocalizable](/Localization/api/bogowarelocalizationilocalizable/) properties plus `[Localize]`-marked ones.

`culture` [CultureInfo](https://docs.microsoft.com/en-us/dotnet/api/system.globalization.cultureinfo)<br>
An optional fixed culture for localization. When `null` (default),
 [CultureInfo.CurrentUICulture](https://docs.microsoft.com/en-us/dotnet/api/system.globalization.cultureinfo.currentuiculture) is evaluated at serialization time,
 which is the correct behavior for per-request culture in ASP.NET.

#### Returns

JsonSerializerOptions<br>
The same `options` instance for fluent chaining.
