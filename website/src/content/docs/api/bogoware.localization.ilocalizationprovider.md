---
title: "ILocalizationProvider interface API reference"
description: "API reference for the ILocalizationProvider interface of Bogoware.Localization: Self-localizing types that can produce their own localized string…"
sidebar:
  label: "ILocalizationProvider"
  order: 99
---


Namespace: Bogoware.Localization

Self-localizing types that can produce their own localized string representation.

```csharp
public interface ILocalizationProvider : ILocalizable
```

Implements [ILocalizable](/Localization/api/bogowarelocalizationilocalizable/)

**Remarks:**

This is the highest-priority step in the [ILocalizationFormatter](/Localization/api/bogowarelocalizationilocalizationformatter/) resolution chain.
 When a type implements both [ILocalizable](/Localization/api/bogowarelocalizationilocalizable/) and [ILocalizationProvider](/Localization/api/bogowarelocalizationilocalizationprovider/),
 the formatter calls [ILocalizationProvider.Localize(CultureInfo)](/Localization/api/bogowarelocalizationilocalizationprovider/#localizecultureinfo) directly, bypassing DI providers, registry templates,
 and fallback formatting entirely.

## Methods

### **Localize(CultureInfo)**

Produces a localized string representation of the current instance.

```csharp
string Localize(CultureInfo culture)
```

#### Parameters

`culture` [CultureInfo](https://docs.microsoft.com/en-us/dotnet/api/system.globalization.cultureinfo)<br>
The target culture. When `null`, defaults to
 [CultureInfo.CurrentUICulture](https://docs.microsoft.com/en-us/dotnet/api/system.globalization.cultureinfo.currentuiculture) at the discretion of the implementor.

#### Returns

[String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>
A culture-aware human-readable string.
