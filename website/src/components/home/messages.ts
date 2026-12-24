// What the demonstrations of the home say. Every sentence, compiler error and response here was printed by
// Bogoware.Localization 0.5.3, by the C# compiler or by the sample API of this repository: run them again before changing one.
export type Lang = 'en' | 'it';

/** The two properties of the message, and what they hold until the reader writes something else. */
export const VALUES = { Sender: 'Ada', File: 'budget.xlsx' } as const;
export type Property = keyof typeof VALUES;

export interface Sentence {
  readonly culture: string;
  /** The language, in the language. */
  readonly name: string;
  readonly template: string;
  /** The sentence, a row for each part: a property, or the words between two of them. */
  readonly rows: readonly string[];
}

const isProperty = (part: string): part is Property => part in VALUES;
export const propertyOf = (row: string): Property | undefined => {
  const name = row.replace(/^\{|\}$/g, '');
  return row.startsWith('{') && isProperty(name) ? name : undefined;
};

const sentence = (culture: string, name: string, ...rows: string[]): Sentence => ({ culture, name, rows, template: rows.join(' ') });

/** The two values trade places from each sentence to the next. */
export const SENTENCES: readonly Sentence[] = [
  sentence('en', 'English', '{Sender}', 'shared', '{File}', 'with you'),
  sentence('it', 'Italiano', '{File}', 'è stato condiviso', 'con te da', '{Sender}'),
  sentence('de', 'Deutsch', '{Sender}', 'hat', '{File}', 'mit dir geteilt'),
  sentence('es', 'Español', '{File}', 'fue compartido', 'contigo por', '{Sender}'),
  sentence('fr', 'Français', '{Sender}', 'a partagé', '{File}', 'avec vous'),
];

export const KEY = 'MyApp.FileShared';
export const fileOf = (culture: string): string => `localized-messages${culture ? `.${culture}` : ''}.json`;

/** The row of each property in a sentence. */
export const placesOf = ({ rows }: Sentence): Readonly<Record<Property, number>> => ({
  Sender: rows.indexOf('{Sender}'),
  File: rows.indexOf('{File}'),
});

/* ---------- the slips ---------- */

export interface Slip {
  readonly id: 'name' | 'missing' | 'kind';
  readonly withKey: string;
  readonly withClass: string;
  readonly error: string;
  /** What the reader gets from the string key; without it, the page fails. */
  readonly read?: string;
}

export const SLIPS: readonly Slip[] = [
  { id: 'name', withKey: 'localizer["file_shard", "Ada", "budget.xlsx"]', withClass: 'new FileShard("Ada", "budget.xlsx")', error: "error CS0246: The type or namespace name 'FileShard' could not be found", read: 'file_shard' },
  { id: 'missing', withKey: 'localizer["file_shared", "Ada"]', withClass: 'new FileShared("Ada")', error: "error CS7036: There is no argument given that corresponds to the required parameter 'File'" },
  { id: 'kind', withKey: 'localizer["file_shared", "Ada", 42]', withClass: 'new FileShared("Ada", 42)', error: "error CS1503: Argument 2: cannot convert from 'int' to 'string'", read: 'Ada shared 42 with you' },
];

/* ---------- who answers ---------- */

export interface Step {
  /** Where the answer is written; the last step has no place of its own. */
  readonly where?: string;
  readonly answer: string;
  readonly lang: string;
  /** Whether it answers when the page opens. */
  readonly on: boolean;
}

export const STEPS: readonly Step[] = [
  { where: 'FileShared : ILocalizationProvider', answer: 'Ada → budget.xlsx', lang: 'it', on: false },
  { where: 'ILocalizationProvider<FileShared>', answer: 'Ada (Vendite) ha condiviso budget.xlsx', lang: 'it', on: false },
  { where: fileOf('it-CH'), answer: 'budget.xlsx è stato condiviso con Lei da Ada', lang: 'it', on: false },
  { where: fileOf('it'), answer: 'budget.xlsx è stato condiviso con te da Ada', lang: 'it', on: true },
  { where: fileOf(''), answer: 'Ada shared budget.xlsx with you', lang: 'en', on: true },
  { answer: 'FileShared(Sender=Ada, File=budget.xlsx)', lang: 'en', on: true },
];

/* ---------- the response of the sample API ---------- */

export const ENDPOINT = `app.MapPost("/api/orders", () => Results.Problem(
    title: "Validation failed",
    statusCode: 400,
    extensions: new Dictionary<string, object?>
    {
        ["errors"] = new ILocalizable[]
        {
            new RequiredFieldError("CustomerName"),
            new InvalidEmailError("Email"),
            new MaxLengthError("Notes", 500)
        }
    }));`;

const response = (...errors: string[]): string => `{
  "title": "Validation failed",
  "status": 400,
  "errors": [
${errors.map((error) => `    "${error}"`).join(',\n')}
  ]
}`;

export const RESPONSES: readonly { readonly culture: string; readonly json: string }[] = [
  { culture: 'en-US', json: response("'CustomerName' is required", "'Email' is not a valid email address", "'Notes' must not exceed 500 characters") },
  { culture: 'it-IT', json: response("'CustomerName' è obbligatorio", "'Email' non è un indirizzo email valido", "'Notes' non deve superare 500 caratteri") },
];

/* ---------- the start ---------- */

export const CLASS_CODE = `using Bogoware.Localization;

namespace MyApp;

public record FileShared(string Sender, string File) : ILocalizable;`;

export const templateCode = (template: string): string => `{
  "${KEY}": "${template}"
}`;

/** A console program also needs the container itself; an ASP.NET Core application has it already. */
export const PACKAGES_CODE = `dotnet add package Bogoware.Localization
dotnet add package Microsoft.Extensions.DependencyInjection`;

export const PROJECT_CODE = `<ItemGroup>
  <EmbeddedResource Include="Resources\\**\\*.json" WithCulture="false" />
</ItemGroup>`;

/** The whole program: it runs as it is. */
export const PROGRAM_CODE = `using System.Globalization;
using Bogoware.Localization;
using Microsoft.Extensions.DependencyInjection;
using MyApp;

var services = new ServiceCollection();
services.AddLocalization(typeof(FileShared).Assembly);

var formatter = services.BuildServiceProvider()
    .GetRequiredService<ILocalizationFormatter>();
var message = new FileShared("Ada", "budget.xlsx");

Console.WriteLine(formatter.Format(message, new CultureInfo("en")));
// → Ada shared budget.xlsx with you

Console.WriteLine(formatter.Format(message, new CultureInfo("it")));
// → budget.xlsx è stato condiviso con te da Ada`;
