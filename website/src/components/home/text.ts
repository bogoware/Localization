// The words of the home, in both languages. A string whose name ends in "Html" holds markup.
import type { Lang, Slip } from './messages';

interface Titled {
  readonly title: string;
  readonly text: string;
}

export interface HomeText {
  readonly opening: {
    readonly title: string;
    readonly lead: string;
    readonly start: string;
    readonly nuget: string;
    readonly platforms: string;
    readonly license: string;
    /** What the drawing shows. */
    readonly scene: string;
    readonly hint: string;
    readonly choose: string;
  };
  readonly slips: {
    readonly title: string;
    readonly lead: string;
    readonly choose: string;
    readonly names: Readonly<Record<Slip['id'], string>>;
    readonly withKey: string;
    readonly withClass: string;
    readonly build: string;
    readonly reader: string;
    readonly passes: string;
    readonly crash: string;
    readonly never: string;
    readonly fineHtml: string;
  };
  readonly answers: {
    readonly title: string;
    readonly lead: string;
    readonly try: string;
    readonly steps: readonly string[];
    /** Under the last step, which nothing switches off. */
    readonly always: string;
    readonly scene: string;
    readonly status: string;
  };
  readonly response: {
    readonly title: string;
    readonly leadHtml: string;
    readonly request: string;
    readonly endpoint: string;
    readonly response: string;
    readonly choose: string;
    readonly note: string;
  };
  readonly start: { readonly title: string; readonly leadHtml: string };
  readonly rest: { readonly title: string; readonly items: readonly (Titled & { readonly path: string; readonly more: string })[] };
  readonly close: { readonly title: string; readonly text: string; readonly install: string; readonly api: string };
}

const en: HomeText = {
  opening: {
    title: 'One message in your code, read by everyone in their own language',
    lead: 'Write the message as a C# class. Its name finds the translation and its properties fill it in: there are no keys to invent and no placeholders to count.',
    start: 'Get started',
    nuget: 'NuGet package',
    platforms: '.NET 8 and .NET 10',
    license: 'MIT licence',
    scene: 'Three lines join a C# class to a sentence. The first goes from the name of the class to the file that holds the sentence. The other two go from the properties Sender and File to their places among the words, and trade places when the language changes.',
    hint: 'Change the language, or the two values.',
    choose: 'Language of the sentence',
  },
  slips: {
    title: 'Slips stop at the build, before a customer reads them',
    lead: 'A string key accepts whatever it is given. A class has a name, a shape and types, so the compiler reads every message with the rest of the code.',
    choose: 'The slip',
    names: { name: 'A misspelt name', missing: 'A missing value', kind: 'The wrong kind of value' },
    withKey: 'With a string key',
    withClass: 'With a class',
    build: 'The build',
    reader: 'The customer',
    passes: 'Passes.',
    crash: 'An error page: the code throws a FormatException.',
    never: 'Never sees it.',
    fineHtml: 'The string keys behave here as they do in <code>IStringLocalizer</code>. The compiler checks the code, not the JSON files: a message without a template is still shown, described by its type, and leaves a warning in the log.',
  },
  answers: {
    title: 'Release before every translation is ready',
    lead: 'A message always goes down the same steps, and stops at the first that knows what to say. The last one always does.',
    try: 'The reader is in Lugano and the culture is it-CH. Switch the steps on and off to see who answers.',
    steps: ['The message itself', 'A provider for its type', 'The template for it-CH', 'The template for it', 'The template for any culture', 'The message, described'],
    always: 'always there, with a warning in the log',
    scene: 'A line comes in at the top and goes down one step at a time. It passes the message itself, its provider and the template for it-CH, which have nothing to say, and goes out to the reader from the template for it. The steps below are dotted: nobody asked them.',
    status: 'Answers:',
  },
  response: {
    title: 'One endpoint, and each reader gets their own language',
    leadHtml: 'With the ASP.NET Core package an endpoint returns messages and its JSON carries sentences. The culture comes from the request: the query string, the cookie or the <code>Accept-Language</code> header.',
    request: 'The request',
    endpoint: 'The endpoint',
    response: 'The response',
    choose: 'Language of the request',
    note: 'The application lists the cultures it supports once, at startup: without the list, every reader gets the default one. The type and traceId of ProblemDetails are left out here.',
  },
  start: {
    title: 'A class, a line for each language, one call',
    leadHtml: 'The JSON files travel inside the assembly, and <code>AddLocalization</code> finds them there. This is the whole program.',
  },
  rest: {
    title: 'What else is taken care of',
    items: [
      { title: 'A message inside a message', text: 'A property can be a message too. It is localized in its place, in the same language, however deep it is.', path: 'guides/nested-localization/', more: 'Nested localization' },
      { title: 'Wording that changes from one application to another', text: 'A library ships its own sentences. The application adds its files afterwards and replaces only the sentences it wants to; the log lists each replacement.', path: 'guides/additive-configuration/', more: 'Additive configuration' },
      { title: 'Notes for whoever translates', text: 'The template files accept comments and trailing commas, so an explanation can stand right above its sentence.', path: 'guides/json-templates/', more: 'JSON templates' },
      { title: 'Data that has to stay data', text: 'An attribute keeps a property as an object in the JSON, for a client that needs the values and not the sentence.', path: 'guides/json-serialization/', more: 'JSON serialization' },
      { title: 'Missing translations, called by name', text: 'A message without a template writes a warning with the full name of its type, which is also the key to add.', path: 'concepts/provider-chain/', more: 'Provider chain' },
      { title: 'Unit tests without files', text: 'An in-memory registry takes a template for each type, straight from the code of the test.', path: 'concepts/localization-registry/', more: 'Localization registry' },
    ],
  },
  close: {
    title: 'Start with one message',
    text: 'The core package depends only on the .NET abstractions for dependency injection and logging.',
    install: 'Get started',
    api: 'API reference',
  },
};

const it: HomeText = {
  opening: {
    title: 'Un solo messaggio nel codice, che ognuno legge nella propria lingua',
    lead: 'Ogni messaggio è una classe C#. Il nome della classe individua la traduzione e le proprietà la completano, senza chiavi da inventare né segnaposto da contare.',
    start: 'Inizia da qui',
    nuget: 'Pacchetto NuGet',
    platforms: '.NET 8 e .NET 10',
    license: 'Licenza MIT',
    scene: 'Tre linee collegano una classe C# a una frase. La prima va dal nome della classe al file che la contiene. Le altre due partono dalle proprietà Sender e File fino alla loro posizione tra le parole, e si scambiano quando cambia la lingua.',
    hint: 'È possibile cambiare la lingua e i due valori.',
    choose: 'Lingua della frase',
  },
  slips: {
    title: 'Le sviste si fermano in compilazione, prima che arrivino a un cliente',
    lead: 'Una chiave testuale accetta qualsiasi cosa. Una classe ha un nome, una struttura e dei tipi: il compilatore controlla ogni messaggio insieme al resto del codice.',
    choose: 'La svista',
    names: { name: 'Un nome sbagliato', missing: 'Un valore mancante', kind: 'Un valore di tipo sbagliato' },
    withKey: 'Con una chiave testuale',
    withClass: 'Con una classe',
    build: 'La compilazione',
    reader: 'Il cliente',
    passes: 'Va a buon fine.',
    crash: 'Una pagina di errore: il codice lancia una FormatException.',
    never: 'Non la vede mai.',
    fineHtml: 'Qui le chiavi testuali si comportano come in <code>IStringLocalizer</code>. Il compilatore controlla il codice, non i file JSON: un messaggio senza template viene comunque mostrato, descritto dal suo tipo, e genera un avviso nel log.',
  },
  answers: {
    title: 'Si può rilasciare prima che tutte le traduzioni siano pronte',
    lead: 'Ogni messaggio scende gli stessi gradini e si ferma al primo che ha una risposta. L’ultimo ce l’ha sempre.',
    try: 'Chi legge è a Lugano e la cultura è it-CH. Attivando e disattivando i gradini si vede quale risponde.',
    steps: ['Il messaggio stesso', 'Un provider per il suo tipo', 'Il template per it-CH', 'Il template per it', 'Il template per ogni cultura', 'La descrizione del messaggio'],
    always: 'c’è sempre, con un avviso nel log',
    scene: 'Una linea entra in alto e scende un gradino alla volta. Supera il messaggio stesso, il suo provider e il template per it-CH, che non hanno risposta, ed esce dal template per it verso chi legge. I gradini più in basso sono punteggiati: non vengono interpellati.',
    status: 'Risponde:',
  },
  response: {
    title: 'Un solo endpoint: ognuno riceve la risposta nella propria lingua',
    leadHtml: 'Con il pacchetto per ASP.NET Core, un endpoint restituisce messaggi e il JSON contiene le frasi. La cultura viene rilevata dalla richiesta: query string, cookie o intestazione <code>Accept-Language</code>.',
    request: 'La richiesta',
    endpoint: 'L’endpoint',
    response: 'La risposta',
    choose: 'Lingua della richiesta',
    note: 'L’applicazione dichiara le culture supportate una volta sola, all’avvio; altrimenti ognuno riceve quella predefinita. Qui i campi type e traceId di ProblemDetails sono omessi.',
  },
  start: {
    title: 'Una classe, una riga per lingua, una chiamata',
    leadHtml: 'I file JSON sono incorporati nell’assembly e <code>AddLocalization</code> li trova lì. Questo è il programma completo.',
  },
  rest: {
    title: 'Cos’altro non va più fatto a mano',
    items: [
      { title: 'Comporre un messaggio dentro un altro', text: 'Anche una proprietà può essere un messaggio. Viene localizzata al suo posto, nella stessa lingua, a qualsiasi profondità.', path: 'it/guides/nested-localization/', more: 'Localizzazione annidata' },
      { title: 'Adattare i testi a ogni applicazione', text: 'Una libreria include le proprie frasi. L’applicazione aggiunge poi i propri file e sostituisce solo quelle necessarie; il log registra ogni sostituzione.', path: 'it/guides/additive-configuration/', more: 'Configurazione additiva' },
      { title: 'Spiegare le frasi a chi traduce', text: 'I file dei template accettano commenti e virgole finali: una spiegazione può stare proprio sopra la frase a cui si riferisce.', path: 'it/guides/json-templates/', more: 'Template JSON' },
      { title: 'Separare i dati dalle frasi', text: 'Un attributo mantiene una proprietà come oggetto nel JSON, per i client a cui servono i valori e non la frase.', path: 'it/guides/json-serialization/', more: 'Serializzazione JSON' },
      { title: 'Cercare le traduzioni mancanti', text: 'Un messaggio senza template genera un avviso con il nome completo del tipo, che è anche la chiave da aggiungere.', path: 'it/concepts/provider-chain/', more: 'Catena dei provider' },
      { title: 'Preparare file per gli unit test', text: 'Un registro in memoria consente di associare un template a ogni tipo direttamente dal codice del test.', path: 'it/concepts/localization-registry/', more: 'Registro dei template' },
    ],
  },
  close: {
    title: 'Si comincia da un messaggio',
    text: 'Il pacchetto principale dipende solo dalle astrazioni di .NET per la dependency injection e il logging.',
    install: 'Inizia da qui',
    api: 'Riferimento API',
  },
};

export const HOME: Readonly<Record<Lang, HomeText>> = { en, it };
