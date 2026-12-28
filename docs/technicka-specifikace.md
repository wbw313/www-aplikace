# Technická specifikace – MyTasks

## 1. Úvod

### 1.1 Účel dokumentu

Tento dokument popisuje technické řešení
webové aplikace MyTasks.

Specifikuje datový logický model,
architekturu aplikace, použité technologie
a návrh jednotlivých JavaScriptových tříd.

Technická specifikace vychází z funkční
specifikace aplikace.

### 1.2 Základní technické řešení

MyTasks bude jednostránková webová aplikace
vytvořená pomocí HTML5, CSS3 a JavaScriptu.

Veškerá aplikační logika bude vykonávána
na straně klienta ve webovém prohlížeči.

Pro ukládání dat bude využito localStorage.

Aplikace nebude vyžadovat backendový server
ani externí databázi.

## 2. Datový logický model

Aplikace MyTasks používá dvě datové entity:
Task a Category.

Data budou reprezentována pomocí
JavaScriptových objektů a ukládána
ve formátu JSON do localStorage.

### 2.1 Entita Task

Atributy:

- id (string) – jednoznačný identifikátor
- title (string) – název úkolu
- description (string) – popis úkolu
- priority (string) – low, medium nebo high
- dueDate (string|null) – termín dokončení
- completed (boolean) – stav dokončení
- categoryId (string) – identifikátor kategorie

Atribut id bude unikátní pro každý úkol.

Atribut categoryId bude odkazovat
na existující kategorii.

### 2.2 Entita Category

Atributy:

- id (string) – jednoznačný identifikátor
- name (string) – název kategorie
- color (string) – barva kategorie

Kategorie budou předdefinované
a nebudou uživatelsky upravitelné.

### 2.3 Vazby mezi entitami

Mezi entitami Category a Task existuje
vztah 1:N.

Jedna kategorie může obsahovat více úkolů.

Každý úkol musí být přiřazen
právě jedné existující kategorii.

### 2.4 Ukládání dat

Úkoly budou ukládány do localStorage
jako pole objektů převedené na JSON.

Při spuštění aplikace se data načtou
a převedou zpět na JavaScriptové objekty.

Po vytvoření, úpravě nebo odstranění
úkolu se uložená data aktualizují.

## 3. Architektura aplikace

Aplikace MyTasks bude využívat jednoduchou
klientskou architekturu bez backendového serveru.

Veškeré zpracování dat bude probíhat
ve webovém prohlížeči uživatele.

Aplikace bude rozdělena do tří logických vrstev.

### 3.1 Prezentační vrstva

Prezentační vrstva bude vytvořena pomocí
HTML5 a CSS3.

Bude zajišťovat:
- Zobrazení seznamu úkolů
- Zobrazení formuláře
- Ovládání aplikace uživatelem
- Zobrazení upozornění a chybových hlášení
- Responzivní rozložení

JavaScript bude zajišťovat aktualizaci
uživatelského rozhraní.

### 3.2 Aplikační vrstva

Aplikační vrstva bude implementována
pomocí objektově orientovaného JavaScriptu.

Bude zajišťovat:
- Vytváření nových úkolů
- Úpravy a mazání úkolů
- Změnu stavu dokončení
- Filtrování úkolů
- Kontrolu vstupních údajů

Základními třídami budou Task,
Category a TaskManager.

### 3.3 Datová vrstva

Datová vrstva bude zajišťovat ukládání
a načítání úkolů z localStorage.

Pro práci s uloženými daty bude
vytvořena třída StorageManager.

Data budou ukládána ve formátu JSON.

### 3.4 Komunikace mezi vrstvami

Uživatel provede akci prostřednictvím
uživatelského rozhraní.

JavaScript předá požadavek aplikační logice.

Aplikační logika provede požadovanou
operaci a případně aktualizuje data
prostřednictvím StorageManager.

Po provedení operace se aktualizuje
uživatelské rozhraní.

## 4. Objektově orientovaný návrh tříd

Aplikační logika bude implementována
pomocí JavaScriptových tříd.

Jednotlivé třídy budou mít jasně
oddělené odpovědnosti.

### 4.1 Třída Task

Třída Task reprezentuje jeden úkol.

Atributy:
- id
- title
- description
- priority
- dueDate
- completed
- categoryId

Metody:
- constructor() – vytvoří instanci úkolu
- toggleCompleted() – změní stav dokončení
- update() – aktualizuje údaje úkolu

### 4.2 Třída Category

Třída Category reprezentuje kategorii úkolů.

Atributy:
- id
- name
- color

Metody:
- constructor() – vytvoří instanci kategorie

Kategorie budou v první verzi
aplikace předdefinované.

### 4.3 Třída TaskManager

Třída TaskManager bude zajišťovat
správu všech úkolů.

Bude uchovávat pole objektů Task.

Metody:
- constructor() – inicializuje seznam úkolů
- addTask() – přidá nový úkol
- updateTask() – upraví existující úkol
- deleteTask() – odstraní úkol
- toggleTask() – změní stav úkolu
- getAllTasks() – vrátí všechny úkoly
- getFilteredTasks() – vrátí úkoly podle stavu

Po změně úkolů zajistí jejich uložení
prostřednictvím StorageManager.

### 4.4 Třída StorageManager

Třída StorageManager bude zajišťovat
komunikaci s localStorage.

Metody:
- saveTasks() – uloží úkoly do localStorage
- loadTasks() – načte úkoly z localStorage

Při ukládání bude využívána metoda
JSON.stringify().

Při načítání bude využívána metoda
JSON.parse().

Načtené objekty budou převedeny
na instance třídy Task.

## 5. Použité technologie a struktura projektu

### 5.1 Použité technologie

HTML5:
- Struktura uživatelského rozhraní
- Formuláře pro zadávání úkolů
- Zobrazení seznamu úkolů

CSS3:
- Vizuální styl aplikace
- Responzivní rozložení
- Barevné označení priorit a kategorií

JavaScript (ES6+):
- Objektově orientovaná aplikační logika
- Zpracování uživatelských událostí
- Dynamická aktualizace HTML obsahu
- Validace vstupních údajů
- Filtrování úkolů

localStorage:
- Lokální ukládání dat v prohlížeči
- Zachování úkolů po obnovení stránky

JSON:
- Serializace a deserializace úkolů

Git a GitHub:
- Verzování zdrojového kódu
- Dokumentování jednotlivých fází vývoje
- Uložení projektu ve vzdáleném repozitáři

GitHub Pages:
- Publikování výsledné webové aplikace

### 5.2 Struktura projektu

Projekt bude organizován následovně:

    www-aplikace/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── Task.js
    │   ├── Category.js
    │   ├── TaskManager.js
    │   ├── StorageManager.js
    │   └── app.js
    ├── docs/
    │   ├── funkcni-specifikace.md
    │   └── technicka-specifikace.md
    └── README.md

### 5.3 Popis jednotlivých souborů

index.html:
Hlavní HTML stránka aplikace.

css/style.css:
Soubor obsahující styly uživatelského rozhraní.

js/Task.js:
Implementace třídy Task.

js/Category.js:
Implementace třídy Category.

js/TaskManager.js:
Implementace správy úkolů.

js/StorageManager.js:
Implementace ukládání a načítání dat.

js/app.js:
Vstupní bod aplikace, propojení uživatelského
rozhraní s aplikační logikou.

docs/:
Složka obsahující funkční a technickou
specifikaci projektu.

README.md:
Základní informace o projektu a návod
na jeho spuštění.