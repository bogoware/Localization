---
title: "ILocalizable interface API reference"
description: "API reference for the ILocalizable interface of Bogoware.Localization: Marker interface — opt-in for localization. Any type implementing this interface can be…"
sidebar:
  label: "ILocalizable"
  order: 99
---


Namespace: Bogoware.Localization

Marker interface — opt-in for localization.
 Any type implementing this interface can be formatted by [ILocalizationFormatter](/Localization/api/bogowarelocalizationilocalizationformatter/).

```csharp
public interface ILocalizable
```

**Remarks:**

Implement this interface on types that should participate in the localization pipeline.
 By itself, [ILocalizable](/Localization/api/bogowarelocalizationilocalizable/) carries no members — it simply marks a type as eligible
 for the [ILocalizationFormatter](/Localization/api/bogowarelocalizationilocalizationformatter/) resolution chain.

For self-localizing types, also implement [ILocalizationProvider](/Localization/api/bogowarelocalizationilocalizationprovider/).
 For external localization via dependency injection, register an [ILocalizationProvider&lt;T&gt;](/Localization/api/bogowarelocalizationilocalizationprovider-1/).
