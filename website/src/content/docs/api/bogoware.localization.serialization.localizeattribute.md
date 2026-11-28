---
title: "LocalizeAttribute class API reference"
description: "API reference for the LocalizeAttribute class of Bogoware.Localization: Marks a property for localized serialization. When applied, the property value is…"
sidebar:
  label: "LocalizeAttribute"
  order: 99
---


Namespace: Bogoware.Localization.Serialization

Marks a property for localized serialization.
 When applied, the property value is formatted via [ILocalizationFormatter.Format(ILocalizable, CultureInfo)](/Localization/api/bogowarelocalizationilocalizationformatter/#formatilocalizable-cultureinfo)
 and written as a JSON string instead of its default object structure.

```csharp
public sealed class LocalizeAttribute : System.Attribute
```

Inheritance [Object](https://docs.microsoft.com/en-us/dotnet/api/system.object) → [Attribute](https://docs.microsoft.com/en-us/dotnet/api/system.attribute) → [LocalizeAttribute](/Localization/api/bogowarelocalizationserializationlocalizeattribute/)<br>
Attributes [AttributeUsageAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.attributeusageattribute)

**Remarks:**

In [LocalizationSerializationMode.Auto](/Localization/api/bogowarelocalizationserializationlocalizationserializationmode/#auto) mode, [ILocalizable](/Localization/api/bogowarelocalizationilocalizable/) properties
 are localized automatically; use this attribute on non-[ILocalizable](/Localization/api/bogowarelocalizationilocalizable/) types that have
 an [ILocalizationProvider&lt;T&gt;](/Localization/api/bogowarelocalizationilocalizationprovider-1/) registered in DI.

In [LocalizationSerializationMode.Explicit](/Localization/api/bogowarelocalizationserializationlocalizationserializationmode/#explicit) mode, only properties with this attribute
 are localized — all others use their default serialization.

## Properties

### **TypeId**

```csharp
public object TypeId { get; }
```

#### Property Value

[Object](https://docs.microsoft.com/en-us/dotnet/api/system.object)<br>

## Constructors

### **LocalizeAttribute()**

```csharp
public LocalizeAttribute()
```
