
# MyTasks – webová aplikace pro správu úkolů

Zápočtový projekt pro předmět Tvorba WWW aplikací.

## Popis projektu

MyTasks je jednoduchá jednostránková webová aplikace
určená pro evidenci a organizaci osobních úkolů.

Aplikace funguje na straně klienta a nevyžaduje
registraci ani přihlášení.

## Funkčnosti

- Vytváření nových úkolů
- Zobrazení seznamu úkolů
- Úprava existujících úkolů
- Mazání úkolů s potvrzením
- Označování úkolů jako dokončených
- Filtrování aktivních a dokončených úkolů
- Nastavení priority, kategorie a termínu
- Upozornění na úkoly po termínu
- Automatické ukládání dat do localStorage
- Validace vstupních údajů
- Responzivní uživatelské rozhraní

## Použité technologie

- HTML5
- CSS3
- JavaScript (ES6+, OOP)
- JSON
- localStorage
- Git a GitHub
- GitHub Pages

## Architektura

Aplikace využívá objektově orientovaný JavaScript.

Hlavní třídy:

- Task – reprezentace jednotlivého úkolu
- Category – reprezentace kategorie
- TaskManager – správa úkolů
- StorageManager – ukládání a načítání dat

Soubor `js/app.js` propojuje aplikační logiku
s uživatelským rozhraním.

## Spuštění aplikace

Aplikaci lze spustit pomocí lokálního HTTP serveru.

V kořenové složce projektu spusťte:

```bash
python3 -m http.server 8000
```

Poté otevřete v prohlížeči:

http://localhost:8000

## Ukládání dat

Data jsou ukládána do localStorage příslušného
webového prohlížeče.

Úkoly zůstávají zachovány po obnovení stránky.

Data nejsou synchronizována mezi různými
zařízeními ani prohlížeči.

## Dokumentace

- [Funkční specifikace](docs/funkcni-specifikace.md)
- [Technická specifikace](docs/technicka-specifikace.md)

## Online aplikace

Odkaz na aplikaci bude doplněn po publikování
prostřednictvím GitHub Pages.
