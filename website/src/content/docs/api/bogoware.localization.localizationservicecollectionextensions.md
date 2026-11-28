---
title: "LocalizationServiceCollectionExtensions class"
description: "API reference for the LocalizationServiceCollectionExtensions class of Bogoware.Localization: Extension methods for registering the Bogoware.Localization…"
sidebar:
  label: "LocalizationServiceCollectionExtensions"
  order: 99
---


Namespace: Bogoware.Localization

Extension methods for registering the Bogoware.Localization services in an
  container.

```csharp
public static class LocalizationServiceCollectionExtensions
```

Inheritance [Object](https://docs.microsoft.com/en-us/dotnet/api/system.object) → [LocalizationServiceCollectionExtensions](/Localization/api/bogowarelocalizationlocalizationservicecollectionextensions/)<br>
Attributes [NullableContextAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.nullablecontextattribute), [NullableAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.nullableattribute), [ExtensionAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.extensionattribute)

## Methods

### **AddLocalization(IServiceCollection, Action&lt;JsonLocalizationRegistryBuilder&gt;)**

Registers the localization system with full builder customization.
 Multiple calls are additive: each call appends its configuration delegate
 to the builder pipeline. All delegates execute in registration order at resolution time,
 so later templates override earlier ones on a per-key/per-culture basis.

```csharp
public static IServiceCollection AddLocalization(IServiceCollection services, Action<JsonLocalizationRegistryBuilder> configure)
```

#### Parameters

`services` IServiceCollection<br>
The service collection to add to.

`configure` [Action&lt;JsonLocalizationRegistryBuilder&gt;](https://docs.microsoft.com/en-us/dotnet/api/system.action-1)<br>
A delegate that receives a [JsonLocalizationRegistryBuilder](/Localization/api/bogowarelocalizationjsonlocalizationregistrybuilder/) for loading templates.

#### Returns

IServiceCollection<br>
The same `services` instance for fluent chaining.

**Remarks:**

Both [ILocalizationRegistry](/Localization/api/bogowarelocalizationilocalizationregistry/) and [ILocalizationFormatter](/Localization/api/bogowarelocalizationilocalizationformatter/) are
 registered as singletons. The builder is created lazily at first resolution.

### **AddLocalization(IServiceCollection, Assembly[])**

Convenience overload: scans the provided assemblies for embedded resources in order
 (latter overrides earlier). Default patterns: `["localized-messages", "error-messages"]`.

```csharp
public static IServiceCollection AddLocalization(IServiceCollection services, Assembly[] assemblies)
```

#### Parameters

`services` IServiceCollection<br>
The service collection to add to.

`assemblies` [Assembly[]](https://docs.microsoft.com/en-us/dotnet/api/system.reflection.assembly)<br>
The assemblies to scan for embedded JSON resources.

#### Returns

IServiceCollection<br>
The same `services` instance for fluent chaining.
