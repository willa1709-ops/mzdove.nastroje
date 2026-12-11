# Připravenost mzdových kalkulaček k nasazení

**NO-GO pro produkční použití a sloučení PR #1.** Stav k 11. prosinci 2026. Aritmetika uvedených scénářů je ověřena vůči nezávislým výpočtům. Přímý přístup k českým úředním zdrojům a veřejným GitHub Pages zastavila síťová politika. Před nasazením je třeba potvrdit zejména účinné parametry exekucí a rozhodné období prosincové mzdy vyplacené v lednu.

[PR #1](https://github.com/willa1709-ops/mzdove.nastroje/pull/1) · [Výchozí audit a další referenční výpočty](AUDIT.md)

## Stav předpisů pro roky 2026 a 2027

| Kategorie | Co lze doložit |
| --- | --- |
| Předpisy účinné v roce 2026 | Kód a výchozí dokumentace odkazují na konkrétní znění. Časové znění a správné použití částek nebylo možné znovu potvrdit v primárním zdroji. |
| Vyhlášené předpisy s účinností v roce 2027 | Případné vyhlášené změny, jejich účinnost a přechodná ustanovení zůstávají k ověření. Aplikace má pro rok 2027 pouze převzatý odhad dovolené, ručně zadávanou hranici výdělku a blokovaný výpočet exekuce. |
| Legislativní návrhy | Aktuální stav příslušných sněmovních tisků a předkladatelských materiálů se nepodařilo ověřit. Návrhy nejsou podkladem pro žádnou změnu parametrů v PR. |

U každého zdroje zachyťte časové znění účinné k 31. 12. 2026 a k 1. 1. 2027, všechny změny účinné v průběhu obou let, celé přechodné ustanovení a datum vyhlášení. U ročních částek uchovejte konkrétní sdělení či nařízení, tabulku hodnot a ustanovení, které určuje rozhodné datum. U návrhu zaznamenejte číslo tisku nebo jednací číslo, poslední doložený stav a odkaz na vyhlášení, pokud k němu došlo. [e‑Sbírka][sb] · [Sněmovní tisky][psp]

Sloupec **Ověřená hodnota** popisuje právní ověření v primárním zdroji. Označení **čeká** platí pro oba roky. Datum uvedené jako chování aplikace nebo rozsah k ověření vychází z kódu či zadání.

## Dovolená, nemoc a DPP

| Parametr | Současná hodnota | Ověřená hodnota | Datum účinnosti | Právní základ | Zdroj |
| --- | --- | --- | --- | --- | --- |
| Základ výměry a poměrný nárok | Vstup 4–20 týdnů, výchozí 4. Podíl 1/52 za celý násobek týdenní doby, nejméně 4 násobky. Model používá po–pá a stejný úvazek. | Čeká. Doložit také nárok při 20 směnách za 26 kalendářních dnů a při navazujícím PP. | Ověřit obě roční znění a případné novely. | ZP § 212–214, § 216 odst. 1 | [e‑Sbírka][zp] |
| Zaokrouhlení | Výsledný nárok nahoru na celé hodiny, mezivýsledky zobrazeny na dvě desetinná místa. | Čeká. | Ověřit pro obě roční znění. | ZP § 216 odst. 5 | [e‑Sbírka][zp] |
| Obecná DPN, nejméně 12 a nejvýše 20 týdenních dob | 12 týdenních dob mimo zadané intervaly, ze zadané nemoci maximálně 20 v kalendářním roce. | Čeká. Doložit, které doby patří do 12 a které překážky sdílejí strop 20. | Ověřit obě roční znění. | ZP § 216 odst. 2 a 3, § 348 odst. 1 | [e‑Sbírka][zp] · [MPSV – výkon práce][vykon] |
| DPN při pracovním úrazu nebo nemoci z povolání | Přepínač započte celý zadaný interval nemoci podle modelových směn. | Čeká. Doložit příčinnou souvislost a zacházení při souběhu různých typů absencí. | Ověřit obě roční znění. | ZP § 216 odst. 2 písm. a), § 348 odst. 1 | [e‑Sbírka][zp] · [MPSV – výkon práce][vykon] |
| Svátky, jiné překážky a rozvržené směny | Všední svátky jsou modelové dny. Model vyhodnocuje jen zadanou nemoc a jeden typ pracovní neschopnosti. | Čeká. Doložit svátek během DPN, souběh překážek a nepravidelně rozvržené směny. | Ověřit obě roční znění. | ZP § 216 a § 348 | [e‑Sbírka][zp] · [MPSV – výkon práce][vykon] |
| DPP, fiktivní týdenní doba a odpracovaný rozsah | 20 h týdně a nejméně 80 započitatelných hodin ve vybraném roce. Hodiny zadává uživatel. | Čeká. Doložit, které náhradní doby lze přičíst. | Ověřit obě roční znění. | ZP § 77 odst. 8, § 213 a § 216 | [e‑Sbírka][zp] · [MPSV – dohody][dpp] |
| DPP, nepřetržité trvání | 28 kalendářních dnů uvnitř vybraného roku. Aplikace pracuje s jedním intervalem. | Čeká. Doložit posouzení dohody přes hranici roku a bezprostředně navazujících dohod u téhož zaměstnavatele. | Ověřit pro 31. 12. 2026 a 1. 1. 2027. | ZP § 77 odst. 2 a 8, § 213 a § 216 odst. 1 | [e‑Sbírka][zp] · [MPSV – dohody][dpp] |

ČSSZ je doplňkovým zdrojem pro vznik a evidenci dočasné pracovní neschopnosti a účast zaměstnance na nemocenském pojištění. Projekt počítá dopad nemoci na dovolenou. Náhrada mzdy při DPN a dávka nemocenského vyžadují jiné vstupy a právní základ. Při externím ověření zkontrolujte ZP § 192–194 a zákon č. 187/2006 Sb., zejména ustanovení o účasti pracovníků na DPP a vzniku a trvání DPN. [e‑Sbírka – nemocenské pojištění][poj] · [ČSSZ – nemocenské][nemoc]

## Pravděpodobný výdělek

| Parametr | Současná hodnota | Ověřená hodnota | Datum účinnosti | Právní základ | Zdroj |
| --- | --- | --- | --- | --- | --- |
| Běžné rozhodné období a datum použití | Předchozí kalendářní čtvrtletí podle zadaného měsíce. Nejvýše tolik odpracovaných dnů, kolik dní trval pracovněprávní vztah v čtvrtletí. | Čeká. Potvrdit okamžik zjištění, správnost při výplatě po přelomu a zvláštní období, zejména konto pracovní doby a dohody. | Ověřit zejména použití od 1. 1. 2027. | ZP § 353–355, § 361 | [e‑Sbírka][zp] · [MPSV – průměrný výdělek][vydelek] |
| Hranice pro pravděpodobný výdělek | Méně než 21 odpracovaných dnů. Při 21 dnech aplikace odkazuje na skutečný průměr. | Čeká. Potvrdit, které dny se započítají. | Ověřit obě roční znění. | ZP § 355 odst. 1 | [e‑Sbírka][zp] · [MPSV – průměrný výdělek][vydelek] |
| Podklady a reprezentativnost | Obvyklá mzda včetně zadaných složek a odpovídajících hodin, nebo reprezentativní hrubá mzda a hodiny. Model měsíční mzdy používá 4,348 i jako odhad fondu. | Čeká. Doložit zohlednění dosažené či očekávané mzdy a srovnatelných pracovníků, přesčasů, náhrad a odměn za delší období. | Ověřit obě roční znění. | ZP § 353, § 355 odst. 2, § 358 | [e‑Sbírka][zp] · [MPSV – průměrný výdělek][vydelek] |
| Hrubý měsíční přepočet | Hodinový výdělek × týdenní doba × 4,348. | Čeká. Potvrdit i použití při změně týdenní doby. | Ověřit obě roční znění. | ZP § 356 odst. 2 v dobovém znění | [e‑Sbírka][zp] · [MPSV – průměrný výdělek][vydelek] |
| Zákonná dolní hranice | 134,40 Kč/h předvyplněno pro rok 2026 při 40h stanovené týdenní době. Jiné případy, včetně 2027, uživatel zadává ručně. | Čeká pro oba roky. Doložit částky, měsíc použití, úpravu při odlišné stanovené době a použitelnost zaručeného platu. | Dohledat účinnost obou ročních sdělení MPSV. | ZP § 111, § 112, § 357 a roční sdělení MPSV | [e‑Sbírka][zp] · [MPSV – minimální mzda][minmzda] |

## Exekuce, výživné a insolvence

| Parametr | Současná hodnota | Ověřená hodnota | Datum účinnosti | Právní základ | Zdroj |
| --- | --- | --- | --- | --- | --- |
| Rozhodné období a roční referenční den | Aplikace vybere sadu podle zadaného data, původní popisek tvrdil, že jde o datum výplaty. | Čeká. Získat doslovné znění pro prosinec 2026 a leden 2027. | Ověřit přechod 31. 12. 2026 / 1. 1. 2027 a případné změny během roku. | NV č. 595/2006 Sb. § 4, přechodná ustanovení novel | [Nařízení][nz] · [Novela 548/2025][novela] · [MS – srážky][ms] |
| Čistá mzda a jiné příjmy | Částka již určená uživatelem. Kalkulačka její složení nevyhodnocuje. | Čeká. Doložit daň a pojistné, náhrady výdajů, souběh příjmů a více plátců. | Ověřit obě roční znění. | OSŘ § 277 a § 286–289, § 299 | [OSŘ][osr] · [MS – srážky][ms] |
| Životní minimum jednotlivce | 4 860 Kč v sadě pro 2026. | Čeká pro oba roky. Potvrdit částku ke správnému referenčnímu dni. | Kód 1. 1.–31. 12. 2026. Ověřit účinnost změn. | NV č. 595/2006 Sb. § 1, zákon č. 110/2006 Sb. § 2 a příslušná úprava částek | [Nařízení][nz] · [Životní minimum][zivot] |
| Normativní nájemné | 9 430 Kč v sadě pro 2026. | Čeká pro oba roky. Doložit, kterou kategorii obce, domácnosti a bydlení předpis odkazuje a který předpis vyhlašuje hodnotu. | Kód 1. 1.–31. 12. 2026. Ověřit roční prováděcí předpisy. | NV č. 595/2006 Sb. § 1, zákon č. 151/2025 Sb. a prováděcí předpisy | [Nařízení][nz] · [Dávka státní sociální pomoci][davka] |
| Energetický paušál | 2 300 Kč v sadě pro 2026. | Čeká pro oba roky. Doložit referenční domácnost a hodnotu v účinném znění. | Kód 1. 1.–31. 12. 2026. Ověřit účinnost změn. | NV č. 595/2006 Sb. § 1, zákon č. 151/2025 Sb. a prováděcí předpisy | [Nařízení][nz] · [Dávka státní sociální pomoci][davka] |
| Základ povinného a podíl na vyživovanou osobu | 85 % ze součtu, před zaokrouhlením 14 101,50 Kč. Podíl 1/4, tedy 3 525,375 Kč. | Čeká pro oba roky. | Kód 1. 1.–31. 12. 2026. | NV č. 595/2006 Sb. § 1 | [Nařízení][nz] · [Novela 548/2025][novela] |
| Započtení vyživovaných osob a manžela či partnera | Počet určuje uživatel. Samostatný vstup eviduje započitatelného manžela nebo partnera podle popisu na stránce. | Čeká. Doložit doklad o důchodu, druh důchodu, osobu oprávněnou z výživného, společné dítě a souběh srážek obou partnerů. | Ověřit obě roční znění. | NV č. 595/2006 Sb. § 1, OSŘ § 278 | [Nařízení][nz] · [MS – srážky][ms] · [ČSSZ][cssz] |
| Hranice plně zabavitelné části a zaokrouhlení | 1,9násobek základu, tedy 31 521 Kč. Součet nezabavitelných částek nahoru na korunu. Díl do hranice dolů na korunový násobek tří. Nadlimitní část celá. | Čeká. Potvrdit pořadí zaokrouhlení, práci s haléři a postup na hranici. | Kód 1. 1.–31. 12. 2026. Ověřit obě roční znění. | NV č. 595/2006 Sb. § 2–3, OSŘ § 278–279 | [Nařízení][nz] · [OSŘ][osr] |
| Přednostní pohledávky a pořadí | Pro maximální srážku jedna či dvě třetiny dle zvoleného režimu. Každý dluh a rozdělení mezi pohledávky jsou mimo model. | Čeká. Doložit seznam přednostních pohledávek, obě třetiny, okamžik doručení a pořadí současně doručených pohledávek. | Ověřit obě roční znění. | OSŘ § 279 odst. 1 a 2, § 280 | [OSŘ][osr] · [MS – srážky][ms] |
| Čtyři exekuce a důchodová výjimka | Přepínač čtyř exekucí. S doloženým důchodem se výjimka vyhodnocuje při třetině pod 1 089 Kč. | Čeká. Doložit rozhodné příkazy a jejich doručení, oprávněné důchody, odvození a výši limitu s DPH, rovnost s limitem. | Ověřit k 31. 12. 2026 i od 1. 1. 2027. | OSŘ § 279 odst. 4–5, vyhláška č. 313/2007 Sb. § 3 a § 7 | [OSŘ][osr] · [Vyhláška][odmena] · [ČSSZ][cssz] |
| Výživné, paušál plátce a pořadí | Samostatné běžné výživné do dostupné srážky. Alokace na dlužné výživné, jiné pohledávky a paušál plátce jsou mimo model. | Čeká. Doložit, jak rozsah a pořadí mění souběh a uplatněný paušál. | Ověřit obě roční znění. | OSŘ § 270, § 279–280 a vyhláška č. 517/2021 Sb. | [OSŘ][osr] · [Vyhláška o paušálu plátce][pausal] · [MS – srážky][ms] |
| Insolvenční splátka, odměna a výdaje | Standardní rozsah dvou třetin s nadlimitní částí nebo splátka podle zadání uživatele. Rozpis používá zadané náklady, výchozí odměna s výdaji 1 089 Kč. | Čeká. Doložit soudní odchylku, náklady s DPH u jednotlivce a manželů, výživné a pořadí dalších plateb. | Ověřit obě roční znění i přechodná ustanovení podle režimu oddlužení. | Insolvenční zákon § 398 a § 406, vyhláška č. 313/2007 Sb. § 3 a § 7 | [Insolvenční zákon][ins] · [Vyhláška][odmena] · [MS – oddlužení][msins] |

Pro přelom roku si vyžádejte od Ministerstva spravedlnosti příklad se samostatně uvedeným měsícem zúčtování, dnem řádné výplaty a použitými parametry. Vedle řádné výplaty v lednu vyjasněte doplatek dřívější mzdy a výplatu za více měsíců najednou včetně § 286 OSŘ. Ověřte také, jak se nakládá se změnou rozhodných hodnot během roku a která verze nařízení řídí první srážku. [Nařízení][nz] · [OSŘ][osr] · [MS – srážky][ms]

## Nezávislé výpočty přes přelom roku

Výsledky níže jsou vypočtené z výslovně uvedených předpokladů. Testy spouštějí stejnou výpočetní logiku jako aplikace. Právně otevřené scénáře v tabulce slouží k porovnání výkladů.

| Scénář | Odvození | Výsledek v PR |
| --- | --- | --- |
| DPN 21. 12. 2026–10. 1. 2027, 40 h týdně, 4 týdny dovolené | V modelu po–pá jde v roce 2026 o 11 kalendářních a 9 modelových pracovních dnů. Při celoročním PP strop uznání neomezuje devět dnů, 261 ÷ 5 dává 52 celých dob a nárok 160 h. | 160 h za 2026. |
| Pokračování DPN do 10. 1. 2027, konec PP 1. nebo 2. 4. 2027 | Lednová část má 10 kalendářních a 6 modelových pracovních dnů. Do 1. 4. zbývá 59 dnů mimo nemoc, tedy 11 celých dob a ⌈11 × 160 ÷ 52⌉ = 34 h. Do 2. 4. má zaměstnanec mimo nemoc přesně 60 dnů a přičte se 6 dnů nemoci, tedy 13 celých dob a 40 h. | 34 h / 40 h jako modelový odhad 2027. |
| DPP 4. 12. 2026–28. 1. 2027 | Oba roky mají po 28 dnech. Prosincových 79,99 h nedosáhne prahu; lednových 80 h tvoří čtyři násobky po 20 h. ⌈4 × 20 × 4 ÷ 52⌉ = 7 h. | 0 h / 7 h. |
| DPP 14. 12. 2026–17. 1. 2027, 80 h v každém roce | Celkem 35 kalendářních dnů, z toho 18 a 17. Při požadavku 28 dnů uvnitř roku je výsledek 0 h / 0 h. Při započtení souvislého trvání celé dohody a samostatném posouzení 80 hodin v každém roce je modelová alternativa 7 h / 7 h. | 0 h / 0 h. Potvrdit závazný výklad. |
| Pravděpodobný výdělek použitý v lednu 2027 | Pro standardní případ je předchozí čtvrtletí 1. 10.–31. 12. 2026. Při 20 dnech vychází ze vzorku 14 400 Kč ÷ 96 h = 150 Kč/h a 150 × 40 × 4,348 = 26 088 Kč, pokud zadaná použitelná hranice výsledek nezvýší. Při 21 dnech model odkáže na skutečný výdělek. | 150 Kč/h a 26 088,00 Kč při testovací hranici 150 Kč/h. Při 21 dnech se výsledek odhadu nevypočte. |
| Prosincová čistá mzda 30 000 Kč, bez vyživovaných osob, výplata 15. 1. 2027 | Pokud rozhoduje prosincová sada, ⌈16 590 × 0,85⌉ = 14 102 Kč, zbytek 15 898 Kč, jedna třetina 5 299 Kč a dvě 10 598 Kč. Pokud rozhoduje lednová sada, výsledek závisí na ověřených lednových parametrech. Modelový test s umělým zvýšením nájemného o 1 000 Kč dává ochranu 14 952 Kč, hranici 33 421 Kč a srážky 5 016 / 10 032 Kč. | Prosincové datum → 5 299 / 10 598 Kč. Lednové datum → výpočet zastaven. Umělá sada pouze v testu. |

## Výsledky předprodukčních kontrol

| Kontrola | Výsledek |
| --- | --- |
| Jednotkové testy | `npm test` prošel ve čtyřech souborech. Všech 39 scénářů prošlo, včetně šesti nových scénářů na přelomu roku. |
| Lokální web pod `/mzdove.nastroje/` | Chromium při šířkách 320, 375, 768, 771 a 1 366 px načetl všechny tři stránky, styly a moduly. Prošla navigace, scénáře pro přelom roku i zastavení lednové exekuce. Automatický požadavek na výchozí ikonu prohlížeče v lokálním serveru vrátil 404, výpočty a navigace fungovaly. |
| Externí URL ve zdrojích a dokumentaci, včetně tras publikovaného webu | Ověřeno 35 adres. Pět odkazů na GitHub.com vrátilo HTTP 200. U 30 adres, včetně sedmi adres Pages, proxy odmítla vytvořit spojení (HTTP 403 při CONNECT). HTTP stav těchto cílových webů je neznámý. |
| GitHub Pages | GitHub API potvrdilo `built` pro `main:/` a vynucení HTTPS. Viz kontrola veřejné adresy níže. |

## Kontroly před zveřejněním

- U všech blokujících bodů v tabulkách doplňte odkaz na přesné časové znění, ověřenou hodnotu a datum účinnosti. Zvlášť doložte výběr exekuční sady pro lednovou výplatu prosincové mzdy, právní posouzení DPP přes konec roku a hodinovou hranici výdělku při použití v roce 2027.
- Z veřejné sítě ověřte odpověď HTTP všech stránek na Pages a odkazy, které jsou na nich publikované. Po otevření stránky na podcestě repozitáře vyzkoušejte výpočet, funkční import modulů a mobilní navigaci. GitHub API potvrdilo `built` pro commit `9262b47969951975b491b2ce4b424aa23dab51e1` ze zdroje `main:/` a vynucení HTTPS. API samo neprokazuje funkčnost adresy v prohlížeči. [Veřejná adresa][pages]
- Jednotkové testy ověřují model včetně přelomu roku. GitHub Pages a testy mají nezávislé spouštěče. Stav běhu ověřte přímo u revize určené k publikaci. [Actions][actions]

[sb]: https://e-sbirka.gov.cz/
[psp]: https://www.psp.cz/sqw/tisky.sqw
[zp]: https://e-sbirka.gov.cz/sb/2006/262
[vykon]: https://ppropo.mpsv.cz/X46Dobyposuzovanejakovykonprace
[dpp]: https://mpsv.gov.cz/novinky-v-pracovnim-pravu
[poj]: https://e-sbirka.gov.cz/sb/2006/187
[nemoc]: https://www.cssz.cz/web/cz/nemocenske
[vydelek]: https://ppropo.mpsv.cz/XXI8Prumernyvydelek
[minmzda]: https://mpsv.gov.cz/minimalni-mzda
[nz]: https://e-sbirka.gov.cz/sb/2006/595
[novela]: https://e-sbirka.gov.cz/sb/2025/548
[ms]: https://exekuce.justice.cz/vypocet-srazek-ze-mzdy/
[osr]: https://e-sbirka.gov.cz/sb/1963/99
[zivot]: https://e-sbirka.gov.cz/sb/2006/110
[davka]: https://e-sbirka.gov.cz/sb/2025/151
[cssz]: https://www.cssz.cz/
[odmena]: https://e-sbirka.gov.cz/sb/2007/313
[pausal]: https://e-sbirka.gov.cz/sb/2021/517
[ins]: https://e-sbirka.gov.cz/sb/2006/182
[msins]: https://insolvence.justice.cz/kalkulator-splatek/
[pages]: https://willa1709-ops.github.io/mzdove.nastroje/
[actions]: https://github.com/willa1709-ops/mzdove.nastroje/actions
