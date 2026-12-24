---
title: Culture Fallback
description: How the registry finds a template, from the exact culture to its parent culture and then to the invariant one.
sidebar:
  order: 4
---

When resolving a template from the registry, the localization system tries three cultures, in this order, and stops at the first that has one.

## Fallback Chain

For a request with culture `pt-BR` (Portuguese, Brazil):

1. **Exact match** — look for `pt-BR`
2. **Parent culture** — look for `pt`
3. **Invariant culture** — look for the invariant (empty string) culture

```mermaid
flowchart TD
  accTitle: The three cultures of a request for pt-BR
  accDescr: The registry looks for pt-BR, then for pt, then for the invariant culture. The first template found is used. When none has one, the provider chain goes on.
  exact[pt-BR] -- no template --> parent[pt]
  parent -- no template --> invariant[invariant culture]
  invariant -- no template --> next[next step of the provider chain]
  exact -- found --> used[the template is used]
  parent -- found --> used
  invariant -- found --> used
%% ink1: used
%% ink2: exact parent invariant
```

Only one parent is tried. For `zh-Hant-TW` the registry looks for `zh-Hant-TW`, `zh-Hant` and the invariant culture, and never for `zh`.

If no template is found at any level, the resolution continues to the next step in the [provider chain](/Localization/concepts/provider-chain/).

## Example

Given these templates:

```json
// localized-messages.en-US.json
{ "MyApp.Greeting": "Hello, {Name}!" }

// localized-messages.en.json
{ "MyApp.Greeting": "Hello, {Name}." }

// localized-messages.json (invariant)
{ "MyApp.Greeting": "Hello {Name}" }
```

| Requested Culture | Resolved Template |
|-------------------|-------------------|
| `en-US` | `"Hello, {Name}!"` |
| `en-GB` | `"Hello, {Name}."` (falls back to `en`) |
| `en` | `"Hello, {Name}."` |
| `fr-FR` | `"Hello {Name}"` (falls back to invariant) |

## Setting the Culture

The formatter uses `CultureInfo.CurrentUICulture` by default. You can also pass an explicit culture:

```csharp
var message = formatter.Format(error, new CultureInfo("it-IT"));
```
