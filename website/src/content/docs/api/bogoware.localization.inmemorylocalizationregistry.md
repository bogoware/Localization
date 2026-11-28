---
title: "InMemoryLocalizationRegistry API reference"
description: "API reference for the InMemoryLocalizationRegistry class of Bogoware.Localization: A simple in-memory registry backed by a flat dictionary (FQDN → format…"
sidebar:
  label: "InMemoryLocalizationRegistry"
  order: 99
---


Namespace: Bogoware.Localization

A simple in-memory registry backed by a flat dictionary (FQDN → format pattern).
 Culture-insensitive — always returns the registered template regardless of the requested culture.
 Intended for unit testing scenarios where culture fallback is not under test.

```csharp
public class InMemoryLocalizationRegistry : ILocalizationRegistry
```

Inheritance [Object](https://docs.microsoft.com/en-us/dotnet/api/system.object) → [InMemoryLocalizationRegistry](/Localization/api/bogowarelocalizationinmemorylocalizationregistry/)<br>
Implements [ILocalizationRegistry](/Localization/api/bogowarelocalizationilocalizationregistry/)<br>
Attributes [NullableContextAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.nullablecontextattribute), [NullableAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.nullableattribute)

## Methods

### **TryGetTemplate(String, CultureInfo, String&)**

```csharp
public bool TryGetTemplate(string fqdn, CultureInfo culture, String& template)
```

#### Parameters

`fqdn` [String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>

`culture` [CultureInfo](https://docs.microsoft.com/en-us/dotnet/api/system.globalization.cultureinfo)<br>

`template` [String&](https://docs.microsoft.com/en-us/dotnet/api/system.string&)<br>

#### Returns

[Boolean](https://docs.microsoft.com/en-us/dotnet/api/system.boolean)<br>
