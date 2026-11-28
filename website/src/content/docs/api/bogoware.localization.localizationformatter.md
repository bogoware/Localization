---
title: "LocalizationFormatter class API reference"
description: "API reference for the LocalizationFormatter class of Bogoware.Localization: Unified formatter with resolution chain for ILocalizable and arbitrary values."
sidebar:
  label: "LocalizationFormatter"
  order: 99
---


Namespace: Bogoware.Localization

Unified formatter with resolution chain for [ILocalizable](/Localization/api/bogowarelocalizationilocalizable/) and arbitrary values.

```csharp
public class LocalizationFormatter : ILocalizationFormatter
```

Inheritance [Object](https://docs.microsoft.com/en-us/dotnet/api/system.object) → [LocalizationFormatter](/Localization/api/bogowarelocalizationlocalizationformatter/)<br>
Implements [ILocalizationFormatter](/Localization/api/bogowarelocalizationilocalizationformatter/)<br>
Attributes [NullableContextAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.nullablecontextattribute), [NullableAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.nullableattribute)

## Constructors

### **LocalizationFormatter(ILocalizationRegistry, IServiceProvider, ILogger&lt;LocalizationFormatter&gt;)**

Unified formatter with resolution chain for [ILocalizable](/Localization/api/bogowarelocalizationilocalizable/) and arbitrary values.

```csharp
public LocalizationFormatter(ILocalizationRegistry registry, IServiceProvider serviceProvider, ILogger<LocalizationFormatter> logger)
```

#### Parameters

`registry` [ILocalizationRegistry](/Localization/api/bogowarelocalizationilocalizationregistry/)<br>

`serviceProvider` IServiceProvider<br>

`logger` ILogger&lt;LocalizationFormatter&gt;<br>

## Methods

### **Format(ILocalizable, CultureInfo)**

```csharp
public string Format(ILocalizable value, CultureInfo culture)
```

#### Parameters

`value` [ILocalizable](/Localization/api/bogowarelocalizationilocalizable/)<br>

`culture` [CultureInfo](https://docs.microsoft.com/en-us/dotnet/api/system.globalization.cultureinfo)<br>

#### Returns

[String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>

### **Format&lt;T&gt;(T, CultureInfo)**

```csharp
public string Format<T>(T value, CultureInfo culture)
```

#### Type Parameters

`T`<br>

#### Parameters

`value` T<br>

`culture` [CultureInfo](https://docs.microsoft.com/en-us/dotnet/api/system.globalization.cultureinfo)<br>

#### Returns

[String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>
