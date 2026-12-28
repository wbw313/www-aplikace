# Funkční specifikace – MyTasks

## 1. Úvod

### 1.1 Název aplikace
MyTasks – webová aplikace pro správu úkolů.

### 1.2 Účel aplikace
Cílem aplikace MyTasks je umožnit uživatelům
jednoduchou evidenci a organizaci osobních úkolů.

Aplikace bude sloužit k vytváření, úpravě,
mazání a sledování stavu jednotlivých úkolů.

### 1.3 Cílová skupina
Aplikace je určena běžným uživatelům, kteří
potřebují organizovat své každodenní povinnosti,
například studentům nebo zaměstnancům.

### 1.4 Základní charakteristika
MyTasks bude jednostránková webová aplikace
fungující přímo ve webovém prohlížeči.

Uživatel nebude potřebovat registraci
ani přihlášení.

Data budou ukládána lokálně v prohlížeči,
takže budou dostupná i po obnovení stránky
ve stejném prohlížeči.

## 2. Datový konceptuální model

Aplikace MyTasks pracuje se dvěma základními
entitami: Úkol a Kategorie.

### 2.1 Entita Úkol (Task)

Úkol představuje jednotlivou činnost,
kterou si uživatel přeje evidovat.

Každý úkol obsahuje následující informace:

- ID – jednoznačný identifikátor úkolu
- Název – stručné pojmenování úkolu
- Popis – podrobnější informace o úkolu
- Priorita – nízká, střední nebo vysoká
- Termín dokončení – datum plánovaného dokončení
- Stav – dokončený nebo nedokončený
- Kategorie – přiřazená kategorie úkolu

### 2.2 Entita Kategorie (Category)

Kategorie slouží k tematickému rozdělení úkolů.

Každá kategorie obsahuje:

- ID – jednoznačný identifikátor kategorie
- Název – například Škola, Práce nebo Osobní
- Barva – vizuální označení kategorie

### 2.3 Vztahy mezi entitami

Mezi entitami Kategorie a Úkol existuje
vztah 1:N (jedna ku více).

Jedna kategorie může obsahovat libovolný
počet úkolů.

Každý úkol patří právě do jedné kategorie.

Kategorie budou v první verzi aplikace
předdefinované.

## 3. Charakteristika funkčností aplikace

### F01 – Vytvoření úkolu
Uživatel může vytvořit nový úkol prostřednictvím
formuláře.

Povinným údajem je název úkolu.

Volitelné údaje:
- Popis
- Priorita
- Termín dokončení
- Kategorie

Nově vytvořený úkol bude automaticky
označen jako nedokončený.

### F02 – Zobrazení úkolů
Aplikace zobrazí seznam všech uložených úkolů.

U každého úkolu bude uveden:
- Název
- Kategorie
- Priorita
- Termín dokončení
- Stav dokončení

### F03 – Úprava úkolu
Uživatel může změnit údaje již existujícího
úkolu.

Změny se po potvrzení uloží.

### F04 – Odstranění úkolu
Uživatel může odstranit existující úkol.

Před odstraněním bude vyžadováno potvrzení.

### F05 – Změna stavu úkolu
Uživatel může označit úkol jako dokončený
nebo jej vrátit do stavu nedokončený.

### F06 – Filtrování úkolů
Aplikace umožní filtrovat úkoly podle stavu:

- Všechny
- Dokončené
- Nedokončené

### F07 – Ukládání dat
Aplikace bude automaticky ukládat změny
úkolů do lokálního úložiště prohlížeče.

Po opětovném otevření aplikace ve stejném
prohlížeči budou uložené úkoly načteny.

### F08 – Validace vstupních údajů
Aplikace nebude umožňovat vytvoření
úkolu s prázdným názvem.

Při neplatném vstupu zobrazí uživateli
srozumitelné upozornění.

## 4. Uživatelské role a oprávnění

Aplikace MyTasks obsahuje jednu uživatelskou roli:
běžný uživatel.

### 4.1 Běžný uživatel

Uživatel může bez registrace a přihlášení
využívat všechny funkčnosti aplikace.

Má následující oprávnění:

- Zobrazovat seznam úkolů
- Vytvářet nové úkoly
- Upravovat existující úkoly
- Mazat úkoly
- Měnit stav dokončení úkolů
- Filtrovat úkoly podle stavu

Uživatel pracuje pouze s daty uloženými
lokálně v jeho webovém prohlížeči.

Aplikace neobsahuje administrátorskou roli
ani systém správy uživatelských účtů.

## 5. Uživatelské grafické rozhraní

Aplikace MyTasks bude využívat jednoduché
jednostránkové uživatelské rozhraní.

### 5.1 Hlavní obrazovka

Hlavní obrazovka bude obsahovat:

- Název aplikace MyTasks
- Tlačítko pro vytvoření nového úkolu
- Seznam existujících úkolů
- Ovládací prvky pro filtrování úkolů
- Tlačítka pro úpravu a odstranění úkolu

Každý úkol bude zobrazen jako samostatná
položka obsahující základní informace.

### 5.2 Formulář pro vytvoření a úpravu úkolu

Formulář bude obsahovat následující pole:

- Název úkolu
- Popis úkolu
- Priorita
- Termín dokončení
- Kategorie

Součástí formuláře bude tlačítko pro
uložení a tlačítko pro zrušení operace.

### 5.3 Filtrování úkolů

Nad seznamem úkolů budou umístěna
tlačítka pro přepínání mezi zobrazením:

- Všech úkolů
- Nedokončených úkolů
- Dokončených úkolů

### 5.4 Uživatelská zpětná vazba

Aplikace bude uživatele informovat
o neplatných vstupních údajích.

Před odstraněním úkolu zobrazí
potvrzovací dialog.

### 5.5 Responzivní zobrazení

Uživatelské rozhraní bude přizpůsobeno
pro použití na počítači i mobilním zařízení.