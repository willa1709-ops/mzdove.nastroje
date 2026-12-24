# Mzdové nástroje

Webové kalkulačky pro českou mzdovou a personální agendu.

## Stav projektu

K dispozici jsou tři kalkulačky: dovolená, pravděpodobný výdělek a exekuce, výživné a insolvence. Výsledky kontroly, referenční výpočty a stav legislativního ověření uvádí [audit 2026–2027](AUDIT.md).

**Dovolená** nabízí čtyři varianty:

1. **Nový nástup** – datum nástupu, týdenní úvazek (výchozí 40 h), výměra dovolené (výchozí 4 týdny).
2. **Konec PP** – volba „Nastoupil letos?“, datum ukončení, úvazek a výměra.
3. **Dlouhodobá nemoc (§ 216)** – volitelná data nástupu a ukončení, jeden řádek pro období nemoci a další po stisknutí „+ Přidat období“. Prázdné řádky se ignorují. U každého období i souhrnně se zobrazí kalendářní dny, pracovní dny a týdny nemoci (pracovní dny / 5). Překryvy se v nároku nepočítají dvakrát; pro kontrolu se uvádí jak prostý součet řádků, tak součet bez překryvů. Model započítání 12/20 TPD zůstává.
4. **DPP** – termín dohody, započitatelné hodiny, fiktivní TPD 20 hodin a podmínky 28 kalendářních dnů + 80 hodin.

Všechny varianty zobrazují **přepočet nároku na modelové dny dovolené** výrazněji než týdny, dále zákonný **nárok v hodinách**, počet **celých započtených týdenních pracovních dob** a dosazený vzorec. Hodnoty se pro přehled zobrazují na **dvě desetinná místa**, aniž by se mezivýsledky předčasně zaokrouhlovaly; zákonný nárok na dovolenou v hodinách se zaokrouhluje nahoru na celé hodiny. Přepočet na dny používá 5 stejně dlouhých modelových směn za týden. U DPP jde o **fiktivní ekvivalent**, nikoli skutečný počet dní čerpání podle rozvrhu.

## Spuštění

Aplikace je statický web (HTML, CSS, ES modules) bez balíčkovacích závislostí.

```bash
npm run dev
```

Otevřete `http://127.0.0.1:8000`.

Vývojové kontroly vyžadují Node.js 22.13+ řady 22 nebo 24+ a Python 3. Pro běh webu nejsou potřeba knihovny z npm.

```bash
npm ci
npm run lint
npm test
npx playwright install chromium
npm run test:ui
```

## GitHub Pages

Repozitář je veřejně dostupný na [GitHubu](https://github.com/willa1709-ops/mzdove.nastroje).

V **Settings → Pages** lze případně nastavit **Deploy from a branch**, větev `main`, adresář `/ (root)`. GitHub Pages lze u veřejného repozitáře zapnout bez změny výpočetního kódu.

## Automatické testy

Workflow `.github/workflows/tests.yml` při každém pushi do větve `main` nebo pull requestu zkontroluje formátování, ESLint, výpočty a formuláře v Chromiu v Node.js 22. Průběh a výsledek najdete v záložce **Actions** na GitHubu.


## Kontrola pravidel pro rok 2027

Kontrola z 24. 12. 2026 vychází ze [znění zákoníku práce k 1. 1. 2027](https://www.podnikatel.cz/zakony/zakon-c-262-2006-sb-zakonik-prace/zneni-20270101/) a metodiky MPSV. Týká se níže uvedených modelů.

- [Dovolená](https://ppropo.mpsv.cz/X1Dovolenazakalendarnirokajejipo) podle § 77, 212, 213 a 216. Model s neměnným úvazkem a pěti stejnými směnami počítá celé násobky týdenní doby, podíl 1/52 a zaokrouhlení výsledku nahoru na hodiny. Výměru zvolte podle zaměstnavatele a profese. Rozmezí 4–20 týdnů je omezení nástroje. Při změně úvazku během roku je nutný poměrný přepočet podle § 212 odst. 4 mimo tento model.
- [Nemoc](https://ppropo.mpsv.cz/X46Dobyposuzovanejakovykonprace) podle § 216 a 348. Hranice 12 a 20 týdenních dob platí pro obecnou pracovní neschopnost. Pracovní úraz a nemoc z povolání se započtou plně. Přepínač platí pro všechna zadaná období. Další překážky sdílející limit kalkulačka nezahrnuje.
- [Pravděpodobný výdělek](https://ppropo.mpsv.cz/XXI8Prumernyvydelek) podle § 354–357. Obvyklé období začíná nejdříve dnem nástupu. Při méně než 21 odpracovaných dnech zaměstnavatel posoudí obvyklé složky mzdy nebo srovnatelné práce. Model měsíční mzdy je odhad. U proměnlivého úvazku zadává uživatel průměr vážený kalendářními dny zaokrouhlený nahoru na tisíciny hodiny. Zvláštní období u konta pracovní doby a jednorázově splatné odměny za celý úkol (§ 361) nejsou zahrnuta.
- Podle § 111, 112 a 357 a [sdělení 171/2026 Sb.](https://www.sagit.cz/info/sb26171) činí hodinové sazby při 40 h týdně pro skupiny platu 1–4 postupně 148,30 / 178,00 / 207,70 / 237,30 Kč. U mzdy se použije minimální sazba. Pro jinou stanovenou dobu se použije poměr 40 / stanovená doba podle [MPSV](https://mpsv.gov.cz/minimalni-mzda). Samotný kratší úvazek sazbu nemění. Při pozdější novele § 112 znovu prověřte působnost bodu 2 sdělení.

## Legislativní parametry

Parametry dovolené, minimální mzdy, výdělku a srážek jsou v `src/legislation/parameters.js`. Na začátku každého roku a při změně předpisu ověřte hodnoty a účinnost proti úředním zdrojům.

- **Minimální mzda.** Pro 40hodinovou stanovenou týdenní dobu rok 2026 používá 22 400 Kč měsíčně a 134,40 Kč/h, rok 2027 používá 24 900 Kč měsíčně a 148,30 Kč/h. Hodinovou hranici určuje měsíc použití výdělku, stanovená týdenní doba a skupina platu. V letech 2026 a 2027 se načte automaticky, pro ostatní roky se zadává ručně. [MPSV](https://mpsv.gov.cz/minimalni-mzda) · [Sdělení č. 171/2026 Sb.](https://e-sbirka.gov.cz/sb/2026/171)
- **Pracovní poměr.** Pro jeden souvislý vztah ve zvoleném roce model vyžaduje současně 28 kalendářních dnů a čtyři násobky týdenní pracovní doby. Bezprostředně navazující vztahy u téhož zaměstnavatele je třeba posoudit společně podle § 216 odst. 1. Viz [§ 213 odst. 3 a § 350a zákoníku práce](https://ppropo.mpsv.cz/zakon_262_2006#p213-3).
- **DPP.** Nejméně 28 kalendářních dnů nepřetržitého trvání a nejméně 80 započitatelných hodin se posuzuje samostatně za každý kalendářní rok. Ostatní části modelu dovolené používají u let bez úplného ověření označený odhad podle roku 2026. [MPSV](https://ppropo.mpsv.cz/X1Dovolenazakalendarnirokajejipo)
- **Exekuce.** Od roku 2026 podle § 4 nařízení vlády č. 595/2006 Sb. rozhoduje rok výplaty mzdy. Pro výplaty od 1. 1. do 31. 12. 2027 včetně prosincové mzdy vyplacené v lednu 2027 platí [NV č. 297/2026 Sb.](https://e-sbirka.gov.cz/sb/2026/297) a [sdělení č. 284/2026 Sb.](https://e-sbirka.gov.cz/sb/2026/284). [Životní minimum](https://mpsv.gov.cz/zivotni-a-existencni-minimum) 5 500 Kč, [průměr nájemného zveřejněný MSp](https://msp.gov.cz/web/msp/nezabaviteln%C3%A1-%C4%8D%C3%A1stka) 8 620,32 Kč a [energetický paušál podle § 32](https://e-sbirka.gov.cz/sb/2025/151) 2 300 Kč dávají součet 16 420,32 Kč. Na povinného připadá 90 % (14 778,288 Kč), na započitatelnou osobu čtvrtina (3 694,572 Kč). Až součet se zaokrouhlí nahoru na celé Kč. Hranice plné zabavitelnosti je 32 840,64 Kč. [MPSV – nařízení](https://ppropo.mpsv.cz/narizeni_vlady_595_2006) · [Ministerstvo spravedlnosti](https://exekuce.justice.cz/srazky-ze-mzdy-a-jinych-prijmu/)

Externí legislativní podklady z 11. 12. 2026, audit v Codexu a zbývající otevřené otázky jsou uvedeny v [předprodukčním auditu](AUDIT-PREDPRODUKCE.md).

Parametry dovolené pro roky 2026 a 2027 zkontrolovány 25. 12. 2026 podle:

- [Zákoník práce č. 262/2006 Sb. (e-Sbírka)](https://e-sbirka.gov.cz/sb/2006/262)
- [MPSV – doby posuzované jako výkon práce](https://ppropo.mpsv.cz/X46Dobyposuzovanejakovykonprace)
- [MPSV – dovolená u dohod](https://mpsv.gov.cz/novinky-v-pracovnim-pravu)

### Důležité omezení modelu

U pracovního poměru se bez rozpisu směn počítá s rovnoměrným pětidenním týdnem (každý všední den = 1/5 týdenního úvazku) včetně svátků, pokud připadnou na všední den; zákonný nárok tak může být jiný. U více období nemoci jsou kalendářní dny počítány včetně obou dat, ale počty období jsou omezeny na vybraný rok a trvání zaměstnání. Není řešena nepravidelná práce, změny úvazku během roku, různé další započitatelné doby, přesčasové dopady ani specifické individuální případy. U nemoci jsou zohledněny jen zadané intervaly, nikoli kombinace s jinými překážkami podle § 216. Zobrazené „snížení nároku“ není krácením dovolené podle § 223.

**Nástroj je pracovní prototyp, nikoli plně ověřený mzdový software. Před praktickým nasazením je nutné validovat skutečnou evidenci směn, absencí a hraniční situace.**

## Další plánované nástroje

- Odstupné
- Dítě: mateřská, otcovská, rodičovská

`shared/` vznikne až podle reálné potřeby sdílení funkcí, ne předem.

## Soukromí a bezpečnost

Kalkulačky zpracovávají vstupy v prohlížeči. CSP omezuje skripty a styly na vlastní zdroj a blokuje síťová spojení skriptů. Do veřejného repozitáře, testů a hlášení chyb patří pouze smyšlené údaje.
