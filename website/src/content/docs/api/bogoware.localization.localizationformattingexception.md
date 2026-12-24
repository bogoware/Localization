---
title: "LocalizationFormattingException API reference"
description: "API reference for the LocalizationFormattingException class of Bogoware.Localization: Thrown when formatting a localizable value fails at runtime, including…"
sidebar:
  label: "LocalizationFormattingException"
  order: 99
---


Namespace: Bogoware.Localization

Thrown when formatting a localizable value fails at runtime, including
 when a DI-resolved localization provider cannot be invoked via reflection.

```csharp
public class LocalizationFormattingException : LocalizationException, System.Runtime.Serialization.ISerializable
```

Inheritance [Object](https://docs.microsoft.com/en-us/dotnet/api/system.object) → [Exception](https://docs.microsoft.com/en-us/dotnet/api/system.exception) → [LocalizationException](/Localization/api/bogowarelocalizationlocalizationexception/) → [LocalizationFormattingException](/Localization/api/bogowarelocalizationlocalizationformattingexception/)<br>
Implements [ISerializable](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.serialization.iserializable)<br>
Attributes [NullableContextAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.nullablecontextattribute), [NullableAttribute](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.nullableattribute)

## Properties

### **TargetType**

The type that was being localized when the failure occurred, if known.

```csharp
public Type TargetType { get; }
```

#### Property Value

[Type](https://docs.microsoft.com/en-us/dotnet/api/system.type)<br>

### **TargetSite**

```csharp
public MethodBase TargetSite { get; }
```

#### Property Value

[MethodBase](https://docs.microsoft.com/en-us/dotnet/api/system.reflection.methodbase)<br>

### **Message**

```csharp
public string Message { get; }
```

#### Property Value

[String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>

### **Data**

```csharp
public IDictionary Data { get; }
```

#### Property Value

[IDictionary](https://docs.microsoft.com/en-us/dotnet/api/system.collections.idictionary)<br>

### **InnerException**

```csharp
public Exception InnerException { get; }
```

#### Property Value

[Exception](https://docs.microsoft.com/en-us/dotnet/api/system.exception)<br>

### **HelpLink**

```csharp
public string HelpLink { get; set; }
```

#### Property Value

[String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>

### **Source**

```csharp
public string Source { get; set; }
```

#### Property Value

[String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>

### **HResult**

```csharp
public int HResult { get; set; }
```

#### Property Value

[Int32](https://docs.microsoft.com/en-us/dotnet/api/system.int32)<br>

### **StackTrace**

```csharp
public string StackTrace { get; }
```

#### Property Value

[String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>

## Constructors

### **LocalizationFormattingException(String, Type)**

```csharp
public LocalizationFormattingException(string message, Type targetType)
```

#### Parameters

`message` [String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>
A description of the formatting failure.

`targetType` [Type](https://docs.microsoft.com/en-us/dotnet/api/system.type)<br>
The type being localized when the failure occurred, or `null` if unknown.

### **LocalizationFormattingException(String, Exception, Type)**

```csharp
public LocalizationFormattingException(string message, Exception innerException, Type targetType)
```

#### Parameters

`message` [String](https://docs.microsoft.com/en-us/dotnet/api/system.string)<br>
A description of the formatting failure.

`innerException` [Exception](https://docs.microsoft.com/en-us/dotnet/api/system.exception)<br>
The exception that caused the formatting failure.

`targetType` [Type](https://docs.microsoft.com/en-us/dotnet/api/system.type)<br>
The type being localized when the failure occurred, or `null` if unknown.

## Events

### **SerializeObjectState**

#### Caution

BinaryFormatter serialization is obsolete and should not be used. See https://aka.ms/binaryformatter for more information.

---

```csharp
protected event EventHandler<SafeSerializationEventArgs> SerializeObjectState;
```
