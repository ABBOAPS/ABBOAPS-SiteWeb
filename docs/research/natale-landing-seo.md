# Ricerca SEO tecnica — Landing natalizia ABBO APS

> **Decisione di prodotto successiva alla ricerca:** il sito ABBO APS usa il routing hash per le pagine pubbliche. L'URL condiviso della landing è quindi `https://abboaps.org/#/natale`. Il percorso diretto `/natale` resta solo un alias tecnico per il prerendering e la compatibilità SEO della pagina.

**Data:** 17 dicembre 2026  
**Ambito:** nuova route pubblica `/natale` in una SPA React/Vite, indicizzabile da Google e condivisibile sui social.  
**Vincolo:** questa nota documenta requisiti e verifiche; non modifica il codice applicativo.

## Sintesi operativa

Per rendere indicizzabile la landing natalizia servono questi requisiti:

1. `/natale` deve essere una URL HTML reale, stabile e canonica, non una route basata su `#/natale`.
2. Una richiesta diretta a `/natale` deve ricevere `200 OK`, il fallback dell'applicazione e asset caricabili; un server che restituisce `404` o una pagina vuota impedisce o ritarda il rendering.
3. La landing deve avere contenuto testuale significativo nel DOM renderizzato: titolo, descrizione, attività, CTA e informazioni dell'associazione. L'animazione iniziale non deve essere l'unico modo per rendere disponibile il contenuto.
4. La pagina deve impostare `<title>`, meta description, `robots` e un solo `rel="canonical"` coerenti con `/natale`.
5. `https://abboaps.org/natale` deve essere aggiunta al sitemap XML con URL assoluto e `lastmod` reale.
6. La landing deve avere metadati Open Graph con URL e immagine assoluti per le condivisioni.
7. JSON-LD: `Organization` per ABBO APS e `CreativeWork`/`WebPage` per la landing. Usare `Event` solo quando esiste un evento reale con data, luogo e informazioni pubbliche verificabili.

## 1. Route SPA e rendering JavaScript

Google descrive la scansione delle applicazioni JavaScript in tre fasi: crawling, rendering e indexing. Googlebot può eseguire JavaScript e indicizzare l'HTML renderizzato, ma il rendering è asincrono e può essere ritardato. Google raccomanda comunque server-side rendering o pre-rendering perché migliora velocità e compatibilità con crawler che non eseguono JavaScript. [Google — JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

Per una SPA React/Vite:

- usare una route history-based `/natale`, con un normale link `<a href="/natale">` quando la pagina viene collegata dal sito;
- configurare il deploy affinché una richiesta diretta a `/natale` serva l'app shell con `200 OK`;
- mantenere un fallback 404 reale per URL inesistenti, evitando che ogni URL sconosciuta diventi una pagina apparentemente valida;
- preferire pre-rendering/SSR della landing se il contenuto natalizio deve essere letto anche da crawler o strumenti social che non eseguono JavaScript;
- usare URL e asset compatibili con il `base` del deploy Vite. In una route profonda, asset relativi non risolti correttamente possono produrre una pagina vuota anche se il router è corretto.

Google consiglia esplicitamente la History API per le SPA e sconsiglia i fragment URL per caricare viste differenti: i link devono essere elementi `<a>` con `href`, ad esempio `/natale`, non `#/natale`. [Google — Use the History API instead of fragments](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics#use_the_history_api_instead_of_fragments)

### Verifica specifica del repository

Al momento della ricerca:

- `src/App.tsx` non contiene ancora una route `/natale`;
- `src/main.tsx` usa `BrowserRouter` solo per alcune entry dirette (`/abbiamo`, `/link`, `/news/...`) e `HashRouter` negli altri casi; `/natale` dovrà essere trattata come entry diretta crawlable;
- `public/sitemap.xml` non contiene `/natale`;
- `public/robots.txt` consente la scansione generale e dichiara già il sitemap `https://abboaps.org/sitemap.xml`;
- `vite.config.ts` ha `base: './'`: per la nuova route sarà necessario verificare in preview/produzione che CSS, JavaScript, immagini e favicon non vengano richiesti sotto `/natale/...` in modo errato.

Queste sono osservazioni per l'implementazione futura, non modifiche eseguite in questa ricerca.

## 2. Metadata HTML, canonical e indicizzazione

Google raccomanda titoli e meta description unici e descrittivi per aiutare utenti e motore di ricerca a identificare il risultato corretto. La canonical indica la versione preferita della pagina; se viene impostata via JavaScript deve rimanere coerente con quella eventualmente presente nell'HTML iniziale e non devono esistere canonical multiple o conflittuali. [Google — JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

Proposta per `/natale`:

```html
<title>Natale con ABBO APS | Attività, volontariato e comunità</title>
<meta name="description" content="Scopri il Natale di ABBO APS: attività per ragazze e ragazzi, volontariato, donazioni e modi per sostenere la comunità." />
<meta name="robots" content="index,follow" />
<link rel="canonical" href="https://abboaps.org/natale" />
```

Il testo va confermato prima del rilascio, soprattutto se la landing promuoverà attività natalizie con date, luoghi o fasce d'età specifiche. Non usare `noindex` sulla versione pubblica; riservarlo solo a preview, staging o pagine di errore.

## 3. Sitemap XML e robots.txt

Google raccomanda sitemap pubblicati alla root, URL assoluti e inclusion only delle URL che si vogliono vedere nei risultati. Il `lastmod` deve indicare un aggiornamento significativo e verificabile, non una data aggiornata artificialmente. Google ignora `priority` e `changefreq`, quindi non sono necessari per la nuova voce. [Google — Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

Voce attesa, usando la convenzione senza slash finale già presente nel sitemap del repository:

```xml
<url>
  <loc>https://abboaps.org/natale</loc>
  <lastmod>AAAA-MM-GG</lastmod>
</url>
```

Dopo il deploy:

- verificare `https://abboaps.org/natale` con URL Inspection in Google Search Console;
- inviare o aggiornare `https://abboaps.org/sitemap.xml` nel report Sitemaps;
- controllare che il sitemap restituisca `200`, sia UTF-8 e contenga URL canoniche raggiungibili;
- verificare che la risposta di `/natale` non sia bloccata da `robots.txt` o da header/meta `noindex`.

`robots.txt` serve principalmente a controllare l'accesso dei crawler e non è un meccanismo affidabile per rimuovere una pagina dall'indice; per escludere una pagina si usa `noindex` o autenticazione. [Google — Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)

Configurazione minima coerente con quella attuale:

```txt
User-agent: *
Allow: /
Sitemap: https://abboaps.org/sitemap.xml
```

La riga `Sitemap` può rimanere invariata: la nuova route va inserita nel file sitemap, non aggiunta come regola separata in `robots.txt`. Google documenta anche l'invio del sitemap tramite Search Console. [Google — Sitemap discovery and submission](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap#submit-a-sitemap)

## 4. Open Graph e condivisione social

Open Graph non sostituisce la SEO di Google: serve a rappresentare la pagina come oggetto ricco nei social e nei sistemi che leggono quei metadati. Il protocollo definisce quattro proprietà di base: `og:title`, `og:type`, `og:image` e `og:url`. `og:url` è l'identificatore canonico dell'oggetto nel grafo. [Open Graph protocol — Basic metadata](https://ogp.me/#metadata)

Per `/natale`:

```html
<meta property="og:title" content="Natale con ABBO APS" />
<meta property="og:description" content="Attività, volontariato e comunità: scopri il Natale di ABBO APS." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://abboaps.org/natale" />
<meta property="og:image" content="https://abboaps.org/media/natale-og.jpg" />
<meta property="og:site_name" content="ABBO APS" />
<meta property="og:locale" content="it_IT" />
```

Raccomandazioni pratiche:

- usare un'immagine pubblica, stabile, HTTPS e assoluta;
- verificare che l'immagine sia raggiungibile senza cookie o JavaScript;
- non usare l'immagine del carosello come unica immagine OG se il crop verticale mobile produce un'anteprima illeggibile;
- mantenere titolo, descrizione e immagine coerenti con il contenuto effettivamente visibile nella landing;
- aggiungere, se utile, i metadati Twitter/X equivalenti (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`) come compatibilità, senza considerarli un requisito di indicizzazione Google.

## 5. JSON-LD: Organization + landing

Google definisce i dati strutturati come un formato standardizzato che fornisce indizi espliciti sul significato della pagina. Possono abilitare risultati più ricchi, ma non garantiscono la visualizzazione di un rich result. I dati devono descrivere contenuto visibile e reale, non informazioni inventate o nascoste. [Google — Introduction to structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)

### Organization

Google specifica che per `Organization` non esistono proprietà obbligatorie, ma raccomanda di aggiungere quelle rilevanti. `logo` deve essere crawlable/indexable, in un formato supportato e di almeno 112×112 px secondo le linee guida Google. `sameAs` può collegare profili esterni ufficiali. [Google — Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)

Schema.org descrive `Organization` come un'organizzazione quale scuola, ONG, società o club; ABBO APS rientra naturalmente in questo tipo. [Schema.org — Organization](https://schema.org/Organization)

Esempio da adattare con i dati pubblici definitivi:

```json
{
  "@type": "Organization",
  "@id": "https://abboaps.org/#organization",
  "name": "ABBO APS",
  "url": "https://abboaps.org/",
  "logo": "https://abboaps.org/assets/logo-abbo.png",
  "description": "Associazione di promozione sociale che crea spazi di aggregazione, attività e momenti di comunità per ragazze, ragazzi e territorio.",
  "email": "info@abboaps.org",
  "sameAs": [
    "<profilo-social-ufficiale-1>",
    "<profilo-social-ufficiale-2>"
  ]
}
```

Non pubblicare placeholder o profili non ufficiali. Se lo stesso `Organization` è già dichiarato sul sito, mantenere lo stesso `@id`, nome, logo e URL per evitare entità duplicate o contraddittorie.

### CreativeWork/WebPage per la landing

La landing natalizia è prima di tutto una pagina editoriale/promozionale. `CreativeWork` è il tipo Schema.org generico per opere creative, inclusi contenuti software e pagine; [Schema.org — CreativeWork](https://schema.org/CreativeWork). Per una pagina web, `WebPage` può essere usato come tipo più specifico se la struttura implementativa lo preferisce.

Esempio con grafo collegato:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://abboaps.org/#organization",
      "name": "ABBO APS",
      "url": "https://abboaps.org/",
      "logo": "https://abboaps.org/assets/logo-abbo.png",
      "email": "info@abboaps.org"
    },
    {
      "@type": "CreativeWork",
      "@id": "https://abboaps.org/natale#creativework",
      "url": "https://abboaps.org/natale",
      "name": "Natale con ABBO APS",
      "headline": "Buon Natale da ABBO APS",
      "description": "Attività, volontariato e sostegno alla comunità ABBO APS durante il periodo natalizio.",
      "inLanguage": "it-IT",
      "image": "https://abboaps.org/media/natale-og.jpg",
      "publisher": { "@id": "https://abboaps.org/#organization" }
    }
  ]
}
```

`headline`, `description` e `image` devono corrispondere alla pagina reale. Se si usa `WebPage` al posto di `CreativeWork`, mantenere comunque `url`, `name`, `description`, `inLanguage`, `image` e `publisher` coerenti.

## 6. Quando usare `Event`

`Event` descrive qualcosa che accade in un determinato momento e luogo. Schema.org lo definisce per concerti, lezioni, festival e casi analoghi; eventi ripetuti possono essere modellati come oggetti separati. [Schema.org — Event](https://schema.org/Event)

Google richiede, per l'idoneità ai risultati evento, almeno:

- `name`;
- `startDate` in formato ISO 8601;
- `location` di tipo `Place`, con `location.name` e `location.address`.

Google raccomanda inoltre `endDate`, `description`, `image`, `eventStatus`, `organizer` e dati coerenti sull'eventuale offerta. [Google — Event structured data](https://developers.google.com/search/docs/appearance/structured-data/event)

Esempio solo se esiste un'attività natalizia pubblica e calendarizzata:

```json
{
  "@type": "Event",
  "@id": "https://abboaps.org/natale#evento-natale",
  "name": "<nome reale dell'attività>",
  "startDate": "<AAAA-MM-GGThh:mm+01:00>",
  "endDate": "<AAAA-MM-GGThh:mm+01:00>",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": {
    "@type": "Place",
    "name": "<luogo reale>",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "<indirizzo>",
      "addressLocality": "<comune>",
      "addressRegion": "<provincia o regione>",
      "postalCode": "<CAP>",
      "addressCountry": "IT"
    }
  },
  "organizer": { "@id": "https://abboaps.org/#organization" },
  "url": "https://abboaps.org/natale"
}
```

Non usare `Event` per il semplice carosello delle attività, per “Buon Natale da ABBO APS”, per una CTA volontari o per attività senza data/luogo confermati. Un markup evento incompleto o non corrispondente a un evento reale può creare dati fuorvianti e non è necessario per indicizzare la landing.

## 7. Checklist di rilascio

### URL e server

- [ ] `GET https://abboaps.org/natale` restituisce `200 OK`.
- [ ] Refresh diretto e apertura in nuova scheda funzionano.
- [ ] La route usa URL history-based, non hash.
- [ ] Asset CSS/JS/immagini/favicon funzionano dal percorso `/natale`.
- [ ] URL inesistenti restituiscono una vera pagina 404 o una gestione `noindex` appropriata.

### HTML e contenuti

- [ ] Esiste un solo `h1`, con “Natale” e “ABBO APS” in forma naturale.
- [ ] Titolo e meta description sono unici e descrittivi.
- [ ] Il contenuto principale è leggibile dopo il rendering senza click obbligatori.
- [ ] La presentazione typing ha fallback senza animazione e supporta `prefers-reduced-motion`.
- [ ] CTA e link sono elementi semantici con `href` o `button` accessibili.

### Indicizzazione

- [ ] Canonical unica: `https://abboaps.org/natale`.
- [ ] Nessun `noindex` in produzione.
- [ ] `/natale` presente nel sitemap XML con URL assoluto.
- [ ] Sitemap dichiarato in `robots.txt` e inviato in Search Console.
- [ ] Google URL Inspection e Rich Results Test eseguiti sulla build pubblicata.

### Social e dati strutturati

- [ ] `og:title`, `og:type`, `og:url`, `og:image`, `og:description` presenti.
- [ ] Immagine OG assoluta, HTTPS, raggiungibile e leggibile in crop mobile.
- [ ] JSON-LD `Organization` coerente con l'identità già usata dal sito.
- [ ] JSON-LD `CreativeWork`/`WebPage` coerente con il testo visibile.
- [ ] `Event` presente solo con data, luogo, nome e stato reali.
- [ ] Nessun placeholder nel markup pubblicato.

## Fonti primarie consultate

- [Google Search Central — Understand JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google Search Central — Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google Search Central — Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Google Search Central — Introduction to structured data markup](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Google Search Central — Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [Google Search Central — Event structured data](https://developers.google.com/search/docs/appearance/structured-data/event)
- [Schema.org — Organization](https://schema.org/Organization)
- [Schema.org — Event](https://schema.org/Event)
- [Schema.org — CreativeWork](https://schema.org/CreativeWork)
- [Open Graph protocol — Basic metadata](https://ogp.me/#metadata)
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Schema Markup Validator](https://validator.schema.org/)
