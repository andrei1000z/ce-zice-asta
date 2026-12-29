# Ce zice ăsta?

Joc de petrecere în română, pentru 2–16 oameni, fiecare cu telefonul lui, în aceeași cameră sau de la distanță.

**Joacă aici: https://andrei1000z.github.io/ce-zice-asta/**

## Cum se joacă

1. Cineva apasă **Fă o cameră**. Ceilalți scanează codul QR, deschid linkul sau scriu codul de 4 cifre.
2. Jocul alege la întâmplare cine vorbește. Doar acel om vede cuvântul secret și alege unul din trei.
3. Primește **cuvinte pe butoane**: o bază fixă și 8–9 potrivite cu secretul. Le apasă ca să le lege, iar ele apar pe loc la toți. Le poate zice și cu voce tare.
4. Ceilalți scriu pe telefon ce cred că e, ajutați de numărul de litere. Când cineva e aproape, cel care explică apasă pe răspunsul lui. Cine ghicește ia 50–100 de puncte, după viteză, iar restul continuă până expiră timpul.
5. La fiecare răspuns bun primește puncte și cel care explică. Cuvintele medii dau ×1,5, cele grele ×2.
6. Fiecare vorbește o dată pe rundă, iar la final e clasamentul.

Culoarea telefonului spune ce ai de făcut: galben ghicești, roșu vorbești, verde ai ghicit, albastru e răspunsul.

## Cum funcționează

Pagina e statică: HTML, CSS și JavaScript simplu, fără build și fără cont.

- `js/game.js`: regulile. Rulează pe telefonul celui care a făcut camera. Dacă iese sau dispare, alt telefon poate prelua jocul.
- `js/net.js`: leagă telefoanele prin două servere MQTT publice și gratuite (HiveMQ și EMQX) deodată. Dacă unul cade, merge celălalt.
- `js/words.js`: cuvintele. Aici adaugi altele, câte unul pe rând: `medic|doctor: bolnav spital halat`. Se afișează primul, se acceptă amândouă, iar după două puncte sunt indiciile.
- `js/faces.js`: personajele.
- `js/app.js`: ecranele.

Mesajele sunt criptate cu o cheie făcută din codul camerei. Codul are doar 4 cifre, deci e un joc, nu un canal secret: nu scrieți date personale.

## Pornire locală și teste

    python3 -m http.server
    npm test

## Mulțumiri

Ideea de a explica ceva cu foarte puține cuvinte vine din jocuri ca [Person Do Thing](https://persondothing.com). „Ce zice ăsta?” e un proiect independent, neafiliat, cu nume, reguli, personaje și cuvinte proprii.

Codul QR e făcut cu [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) de Kazuhiko Arase (MIT). Fonturile Paytone One și Gabarito sunt sub licența OFL (`fonts/OFL.txt`).
