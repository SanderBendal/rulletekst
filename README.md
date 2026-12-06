# Rulletekst – Filmen er slutt. Samtalen begynner.

Nettsted for filmklubben Rulletekst, laget med Next.js, React, TypeScript og Payload CMS.

## Kom i gang

1. Installer avhengigheter: `npm install`
2. Kopier `.env.example` til en ny fil som heter `.env`.
3. Start prosjektet: `npm run dev`
4. Åpne http://localhost:3000 for nettstedet og http://localhost:3000/admin for Payload.

Krever Node.js 22.23.5 eller nyere.

## Innlogging til admin

- E-post: sensor@gokstadakademiet.no
- Passord: Rulletekst2026

## Database

Prosjektet bruker SQLite. Databasen (`rulletekst.db`) og opplastede bilder (`media/`) ligger i prosjektet, så alt innholdet følger med. Ingen Docker eller ekstra database trengs.

## Innhold i Payload

- **Collections:** Users, Media, Articles, Reviews, Events, Signups
- **Global:** Front Page, bygget med blokker (Event Banner, Review Links, Article Links), slik at klubben selv kan styre innhold og rekkefølge på forsiden.