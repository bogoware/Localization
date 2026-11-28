---
title: "InMemoryLocalizationRegistryBuilder class"
description: "API reference for the InMemoryLocalizationRegistryBuilder class of Bogoware.Localization: Fluent builder for InMemoryLocalizationRegistry. Uses…"
sidebar:
  label: "InMemoryLocalizationRegistryBuilder"
  order: 99
---


Namespace: Bogoware.Localization

Fluent builder for [InMemoryLocalizationRegistry](/Localization/api/bogowarelocalizationinmemorylocalizationregistry/).
 Uses `typeof(T).FullName` as the FQDN key for each registered template.

```csharp
public class InMemoryLocalizationRegistryBuilder
```

Inheritance [Object](https://docs.microsoft.com/en-us/dotnet/api/system.object) → [InMemoryLocalizationRegistryBuilder](/Localization/api/bogowarelocalizationinmemorylocalizationregistrybuilder/)<br>
Attributes [NullableContextAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.nullablecontextattribute), [NullableAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.nullableattribute)

## Constructors

### **InMemoryLocalizationRegistryBuilder()**

```csharp
public InMemoryLocalizationRegistryBuilder()
```

## Methods

### **Add&lt;T&gt;(String)**

Registers a format template for the given type, keyed by its full name.

```csharp
public InMemoryLocalizationRegistryBuilder Add<T>(string format)
```

#### Type Parameters

`T`<br>
The type this template describes. Its `FullName` becomes the FQDN key.

#### Parameters

`format` [String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>
A format string with `{PropertyName}` placeholders that match public properties on .

#### Returns

[InMemoryLocalizationRegistryBuilder](/Localization/api/bogowarelocalizationinmemorylocalizationregistrybuilder/)<br>
This builder instance for fluent chaining.

### **Build()**

Builds the [InMemoryLocalizationRegistry](/Localization/api/bogowarelocalizationinmemorylocalizationregistry/) with all registered templates.

```csharp
public InMemoryLocalizationRegistry Build()
```

#### Returns

[InMemoryLocalizationRegistry](/Localization/api/bogowarelocalizationinmemorylocalizationregistry/)<br>
A new [InMemoryLocalizationRegistry](/Localization/api/bogowarelocalizationinmemorylocalizationregistry/) containing all registered templates.
