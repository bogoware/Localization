---
title: "DoNotLocalizeAttribute class API reference"
description: "API reference for the DoNotLocalizeAttribute class of Bogoware.Localization: Prevents a property from being localized during JSON serialization, overriding…"
sidebar:
  label: "DoNotLocalizeAttribute"
  order: 99
---


Namespace: Bogoware.Localization.Serialization

Prevents a property from being localized during JSON serialization,
 overriding the behavior of [LocalizationSerializationMode.Auto](/Localization/api/bogowarelocalizationserializationlocalizationserializationmode/#auto)
 and [LocalizationSerializationMode.Exhaustive](/Localization/api/bogowarelocalizationserializationlocalizationserializationmode/#exhaustive) modes.

```csharp
public sealed class DoNotLocalizeAttribute : System.Attribute
```

Inheritance [Object](https://docs.microsoft.com/en-us/dotnet/api/system.object) → [Attribute](https://docs.microsoft.com/en-us/dotnet/api/system.attribute) → [DoNotLocalizeAttribute](/Localization/api/bogowarelocalizationserializationdonotlocalizeattribute/)<br>
Attributes [AttributeUsageAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.attributeusageattribute)

**Remarks:**

The property will be serialized using its default JSON representation (object structure)
 regardless of the serialization mode in effect.

## Properties

### **TypeId**

```csharp
public object TypeId { get; }
```

#### Property Value

[Object](https://docs.microsoft.com/en-us/dotnet/api/system.object)<br>

## Constructors

### **DoNotLocalizeAttribute()**

```csharp
public DoNotLocalizeAttribute()
```
