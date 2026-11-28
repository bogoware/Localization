---
title: "LocalizationSerializationMode API reference"
description: "API reference for the LocalizationSerializationMode enum of Bogoware.Localization: Controls which properties are localized during JSON serialization."
sidebar:
  label: "LocalizationSerializationMode"
  order: 99
---


Namespace: Bogoware.Localization.Serialization

Controls which properties are localized during JSON serialization.

```csharp
public enum LocalizationSerializationMode
```

Inheritance [Object](https://docs.microsoft.com/en-us/dotnet/api/system.object) → [ValueType](https://docs.microsoft.com/en-us/dotnet/api/system.valuetype) → [Enum](https://docs.microsoft.com/en-us/dotnet/api/system.enum) → [LocalizationSerializationMode](/Localization/api/bogowarelocalizationserializationlocalizationserializationmode/)<br>
Implements [IComparable](https://docs.microsoft.com/en-us/dotnet/api/system.icomparable), [ISpanFormattable](https://docs.microsoft.com/en-us/dotnet/api/system.ispanformattable), [IFormattable](https://docs.microsoft.com/en-us/dotnet/api/system.iformattable), [IConvertible](https://docs.microsoft.com/en-us/dotnet/api/system.iconvertible)

## Fields

| Name | Value | Description |
| --- | --: | --- |
| Explicit | 0 | Localizes only properties explicitly marked with [LocalizeAttribute](/Localization/api/bogowarelocalizationserializationlocalizeattribute/). All other properties are serialized using their default JSON representation. This is the most performant mode and gives full control over which properties are localized. |
| Auto | 1 | Localizes all [ILocalizable](/Localization/api/bogowarelocalizationilocalizable/) properties automatically, plus any properties explicitly marked with [LocalizeAttribute](/Localization/api/bogowarelocalizationserializationlocalizeattribute/). Properties marked with [DoNotLocalizeAttribute](/Localization/api/bogowarelocalizationserializationdonotlocalizeattribute/) are excluded. This is the default mode, balancing convenience and performance. |
| Exhaustive | 2 | Attempts to localize every property via [ILocalizationFormatter.Format(ILocalizable, CultureInfo)](/Localization/api/bogowarelocalizationilocalizationformatter/#formatilocalizable-cultureinfo). Falls back to `ToString()` for types without a registered provider. Properties marked with [DoNotLocalizeAttribute](/Localization/api/bogowarelocalizationserializationdonotlocalizeattribute/) are excluded. |
