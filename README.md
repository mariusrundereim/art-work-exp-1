# Artwork Community

En webapplikasjon der kunstnere kan dele, administrere og utforske digitale artworks. Bygget som et læringsprosjekt for å øve på Next.js App Router, React 19 og samspill med AI-agenter i utviklingsflyten.

## Kom i gang

**Forutsetninger**

- Node.js 20+
- npm

**Installasjon**

```bash
git clone git@github.com:mariusrundereim/art-work-exp-1.git
cd art-work-exp-1
npm install
npm run dev
```

Åpne [http://localhost:3000](http://localhost:3000) i nettleseren.

**Tilgjengelige scripts**

- `npm run dev` — start utviklingsserver
- `npm run build` — bygg produksjonsversjon
- `npm run start` — kjør produksjonsbygg
- `npm run lint` — kjør ESLint

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, Tailwind CSS 4
- **Språk:** TypeScript 5
- **Validering:** Zod
- **Ikoner:** Lucide React
- **Linting:** ESLint 9 (`eslint-config-next`)
- **API:** Noroff API (ekstern backend)

## Sider

- `/` — Landing med hero, kunstnerintervju og joining steps
- `/login`, `/register` — Autentisering
- `/artworks` — Galleri med filtrering og sortering
- `/artworks/[id]` — Detaljvisning
- `/artworks/create` — Last opp nytt artwork
- `/profile` — Bruker-dashboard
- `/profile/artworks` — Administrer egne artworks

## Features

**Autentisering**

- Registrering og innlogging med e-post og passord
- Valgfri avatar og banner ved registrering
- JWT-token lagret i `localStorage`
- API-nøkkel-generering for autentiserte kall
- Auth-guard hook som beskytter private ruter

**Artwork CRUD**

- Last opp artwork med tittel, kunstner, år, lokasjon, bilde og beskrivelse
- Rediger eget artwork via modal
- Slett eget artwork via bekreftelsesmodal
- Hent og vis kun innlogget brukers artworks

**Filtrering og sortering**

- Predefinerte medium-kategorier (10 hovedkategorier, 50+ underkategorier) fra `public/data/medium-artwork-types.json`
- Sortering på `created`, `updated` og `title`
- Toggle for stigende/synkende rekkefølge
- Paginering med konfigurerbar sidestørrelse (default 10)

**Profil**

- Personlig dashboard med avatar
- Egen visning for å administrere egne artworks

**UI**

- Responsiv header (desktop + mobil)
- Gjenbrukbare komponenter under `components/ui/`: `Button`, `Input`, `Modal`, `FormField`, `Textarea`, `Select`, `Pagination`, `Toggle`, `FilterChip`
- Side-spesifikke komponenter under `components/[page]/`

## Læringslogg

### Vibe coding med AI-agenter

- Skiftet fra å skrive hver linje manuelt til å orkestrere og validere AI-output
- Min rolle: beskrive intensjon, gi kontekst og kvalitetssikre resultatet

### Prompting som ferdighet

- Brukt en blanding av Claude Code og Mistral som agenter i VS Code
- Vage prompter gir vage resultater — må beskrive forventet løsning konkret
- Mindre prompter slår store: små, avgrensede oppgaver gir ryddigere kode
- Brukt `AGENTS.md` og `CLAUDE.md` for å gi prosjektkontekst én gang i stedet for å gjenta i hver prompt

### Next.js App Router (Next 16)

- Lært filbasert routing under `app/`
- Forskjellen mellom server- og client-komponenter
- Dynamiske ruter med `[id]`

### Brukervennlighet

- Predefinerte medium-kategorier i stedet for fritekst gir konsistens og enklere søk
- API-et godtar string, men jeg valgte taksonomi i frontend for bedre brukeropplevelse
- Sorteringslogikk på `Title`, `Created` og `Updated` med toggle for retning
- Modal-bekreftelse før sletting forhindrer uhell

### Auth-flyt

- JWT-håndtering på klient: lagring i `localStorage` og vedlegging i headers
- API-nøkkel som ekstra lag for sikre kall
- Auth-guard hook som redirecter uautentiserte brukere

## Utfordringer

- Forstå forskjellen mellom server- og client-komponenter i App Router
- Få AI-agenter til å respektere prosjektkonvensjoner (kebab-case filnavn, named exports, funksjonelle komponenter)
- Balansere "la AI gjøre alt" mot å faktisk forstå koden som blir generert
