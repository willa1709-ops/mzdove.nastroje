# Připravenost mzdových kalkulaček k nasazení

> Stav po kontrole dne 24. 12. 2026 uvádí [aktualizace dovolené a pravděpodobného výdělku pro rok 2027](README.md#kontrola-pravidel-pro-rok-2027). Níže jsou zachována dřívější zjištění.

> **Aktualizace 24. 12. 2026.** Dřívější pozastavení srážek pro rok 2027 skončilo po vyhlášení NV č. 297/2026 Sb. a zveřejnění průměru nájemného. Viz [aktuální parametry a zdroje](README.md#legislativní-parametry).

> **Aktualizace po PR #1.** Následující audit zachycuje dřívější stav. Podle [metodiky MPSV](https://ppropo.mpsv.cz/X1Dovolenazakalendarnirokajejipo) a § 213 odst. 3 a § 350a ZP model nyní kontroluje i 28 kalendářních dnů. Pro období 5.–30. 1. 2026 vychází 0 h, při prodloužení do 1. 2. při 40 h týdně a výměře 4 týdny vychází 13 h. Samostatné navazující vztahy model nespojuje.

**GO ke schválení a nasazení ověřených oprav v PR #1.** Rozhodnutí z 11. prosince 2026 se vztahuje na orientační kalkulačky dovolené a pravděpodobného výdělku a podporované výplaty v exekuční kalkulačce včetně roku 2026. Výplaty v roce 2027 zobrazují upozornění a zůstávají bez výpočtu do oficiálního vyhlášení a ověření parametrů. Tato podmínka se vztahuje na budoucí zpřístupnění srážek pro rok 2027.

V opakovaných testech tohoto rozsahu se neprojevil další závažný nález. Metodické a právní otázky označené v tabulkách zůstávají otevřené. Přímý přístup k úředním zdrojům a veřejným Pages je z Codexu blokovaný. Referenční výsledky pro doložené scénáře byly ověřeny v kódu a lokálním Chromium. PR je připravený ke schválení.

[PR #1](https://github.com/willa1709-ops/mzdove.nastroje/pull/1) · [Výchozí audit a další referenční výpočty](AUDIT.md)

## Stav předpisů pro roky 2026 a 2027

| Kategorie | Co lze doložit |
| --- | --- |
| Předpisy účinné v roce 2026 | Externě doloženy minimální mzda 22 400 Kč měsíčně / 134,40 Kč/h při stanovené týdenní době 40 h, pravidlo DPP, § 4 nařízení vlády č. 595/2006 Sb. ve znění od 1. 1. 2026 a vyjmenované exekuční hodnoty 2026. |
| Vyhlášené předpisy s účinností v roce 2027 | Externě doloženo sdělení MPSV č. 171/2026 Sb. s minimální mzdou 24 900 Kč měsíčně / 148,30 Kč/h při stanovené týdenní době 40 h od 1. 1. 2027. V časovém znění zákona č. 152/2026 Sb. k 1. 1. 2027 ještě zbývá posoudit dopady na srážky. [Sdělení MPSV][sdeleni] · [Zákon č. 152/2026 Sb.][zakon152] |
| Legislativní návrhy | Aktuální stav příslušných sněmovních tisků a předkladatelských materiálů se nepodařilo ověřit. Návrhy nejsou podkladem pro žádnou změnu parametrů v PR. |

U každého zdroje zachyťte časové znění účinné k 31. 12. 2026 a k 1. 1. 2027, všechny změny účinné v průběhu obou let, celé přechodné ustanovení a datum vyhlášení. U ročních částek uchovejte konkrétní sdělení či nařízení, tabulku hodnot a ustanovení, které určuje rozhodné datum. U návrhu zaznamenejte číslo tisku nebo jednací číslo, poslední doložený stav a odkaz na vyhlášení, pokud k němu došlo. [e‑Sbírka][sb] · [Sněmovní tisky][psp]

Sloupec **Ověřená hodnota** uvádí rozsah podkladů ověřených externě 11. 12. 2026. V Codexu byly přímo ověřeny implementace a výsledky testů. Pokus o načtení všech sedmi nově dodaných úředních odkazů zastavila síťová politika (proxy odmítla CONNECT s HTTP 403). U položek **čeká** zůstává právní ověření otevřené v uvedeném rozsahu.

## Dovolená, nemoc a DPP

| Parametr | Současná hodnota | Ověřená hodnota | Datum účinnosti | Právní základ | Zdroj |
| --- | --- | --- | --- | --- | --- |
| Základ výměry a poměrný nárok | Vstup 4–20 týdnů, výchozí 4. Podíl 1/52 za celý násobek týdenní doby, nejméně 4 násobky. Model používá po–pá a stejný úvazek. | Čeká. Doložit také nárok při 20 směnách za 26 kalendářních dnů a při navazujícím PP. | Ověřit obě roční znění a případné novely. | ZP § 212–214, § 216 odst. 1 | [e‑Sbírka][zp] |
| Zaokrouhlení | Výsledný nárok nahoru na celé hodiny, mezivýsledky zobrazeny na dvě desetinná místa. | Čeká. | Ověřit pro obě roční znění. | ZP § 216 odst. 5 | [e‑Sbírka][zp] |
| Obecná DPN, nejméně 12 a nejvýše 20 týdenních dob | 12 týdenních dob mimo zadané intervaly, ze zadané nemoci maximálně 20 v kalendářním roce. | Čeká. Doložit, které doby patří do 12 a které překážky sdílejí strop 20. | Ověřit obě roční znění. | ZP § 216 odst. 2 a 3, § 348 odst. 1 | [e‑Sbírka][zp] · [MPSV – výkon práce][vykon] |
| DPN při pracovním úrazu nebo nemoci z povolání | Přepínač započte celý zadaný interval nemoci podle modelových směn. | Čeká. Doložit příčinnou souvislost a zacházení při souběhu různých typů absencí. | Ověřit obě roční znění. | ZP § 216 odst. 2 písm. a), § 348 odst. 1 | [e‑Sbírka][zp] · [MPSV – výkon práce][vykon] |
| Svátky, jiné překážky a rozvržené směny | Všední svátky jsou modelové dny. Model vyhodnocuje jen zadanou nemoc a jeden typ pracovní neschopnosti. | Čeká. Doložit svátek během DPN, souběh překážek a nepravidelně rozvržené směny. | Ověřit obě roční znění. | ZP § 216 a § 348 | [e‑Sbírka][zp] · [MPSV – výkon práce][vykon] |
| DPP, fiktivní týdenní doba a odpracovaný rozsah | 20 h týdně a nejméně 80 započitatelných hodin ve vybraném roce. Hodiny zadává uživatel. | Externě doložena podmínka 80 započitatelných hodin posuzovaná samostatně za rok. Ověření jednotlivých náhradních dob zůstává otevřené. | Samostatně za roky 2026 a 2027. | ZP § 77 odst. 8, § 213 a § 216 | [e‑Sbírka][zp] · [MPSV – dovolená][dpp] |
| DPP, nepřetržité trvání | 28 kalendářních dnů uvnitř vybraného roku. Aplikace pracuje s jedním intervalem. | Externě doloženo nejméně 28 kalendářních dnů nepřetržitého trvání, samostatně v každém roce. Bezprostředně navazující dohody zůstávají mimo rozsah výpočtu. | Samostatně za roky 2026 a 2027. | ZP § 77 odst. 2 a 8, § 213 a § 216 odst. 1 | [e‑Sbírka][zp] · [MPSV – dovolená][dpp] |

ČSSZ je doplňkovým zdrojem pro vznik a evidenci dočasné pracovní neschopnosti a účast zaměstnance na nemocenském pojištění. Projekt počítá dopad nemoci na dovolenou. Náhrada mzdy při DPN a dávka nemocenského vyžadují jiné vstupy a právní základ. Při externím ověření zkontrolujte ZP § 192–194 a zákon č. 187/2006 Sb., zejména ustanovení o účasti pracovníků na DPP a vzniku a trvání DPN. [e‑Sbírka – nemocenské pojištění][poj] · [ČSSZ – nemocenské][nemoc]

## Pravděpodobný výdělek

| Parametr | Současná hodnota | Ověřená hodnota | Datum účinnosti | Právní základ | Zdroj |
| --- | --- | --- | --- | --- | --- |
| Běžné rozhodné období a datum použití | Předchozí kalendářní čtvrtletí podle zadaného měsíce. Nejvýše tolik odpracovaných dnů, kolik dní trval pracovněprávní vztah v čtvrtletí. | Čeká. Potvrdit okamžik zjištění, správnost při výplatě po přelomu a zvláštní období, zejména konto pracovní doby a dohody. | Ověřit zejména použití od 1. 1. 2027. | ZP § 353–355, § 361 | [e‑Sbírka][zp] · [MPSV – průměrný výdělek][vydelek] |
| Hranice pro pravděpodobný výdělek | Méně než 21 odpracovaných dnů. Při 21 dnech aplikace odkazuje na skutečný průměr. | Čeká. Potvrdit, které dny se započítají. | Ověřit obě roční znění. | ZP § 355 odst. 1 | [e‑Sbírka][zp] · [MPSV – průměrný výdělek][vydelek] |
| Podklady a reprezentativnost | Obvyklá mzda včetně zadaných složek a odpovídajících hodin, nebo reprezentativní hrubá mzda a hodiny. Model měsíční mzdy používá 4,348 i jako odhad fondu. | Čeká. Doložit zohlednění dosažené či očekávané mzdy a srovnatelných pracovníků, přesčasů, náhrad a odměn za delší období. | Ověřit obě roční znění. | ZP § 353, § 355 odst. 2, § 358 | [e‑Sbírka][zp] · [MPSV – průměrný výdělek][vydelek] |
| Hrubý měsíční přepočet | Hodinový výdělek × týdenní doba × 4,348. | Čeká. Potvrdit i použití při změně týdenní doby. | Ověřit obě roční znění. | ZP § 356 odst. 2 v dobovém znění | [e‑Sbírka][zp] · [MPSV – průměrný výdělek][vydelek] |
| Zákonná dolní hranice | Pro roky 2026 a 2027 předvyplněna hodinová částka dle měsíce použití výdělku. Pole je upravitelné. | Externě doloženo 22 400 Kč/měsíc a 134,40 Kč/h pro 2026, 24 900 Kč/měsíc a 148,30 Kč/h pro 2027. Hodinové sazby platí pro stanovenou dobu 40 h týdně. Použitelný zaručený plat nebo hranici pro jinou stanovenou dobu určuje uživatel. | Od 1. 1. 2026 a 1. 1. 2027. | ZP § 111, § 112, § 357 a roční sdělení MPSV | [MPSV – minimální mzda][minmzda] · [Sdělení č. 171/2026 Sb.][sdeleni] |

## Exekuce, výživné a insolvence

| Parametr | Současná hodnota | Ověřená hodnota | Datum účinnosti | Právní základ | Zdroj |
| --- | --- | --- | --- | --- | --- |
| Rozhodné období a roční referenční den | Aplikace vybere sadu podle data výplaty mzdy. | Externě doložen rok výplaty podle § 4. Prosincová mzda vyplacená v lednu 2027 vyžaduje sadu 2027 podle tohoto pravidla, pokud nepřijde další relevantní změna. | Znění účinné od 1. 1. 2026. | NV č. 595/2006 Sb. § 4 ve znění NV č. 548/2025 Sb. | [MPSV – nařízení][nz-mpsv] · [Novela 548/2025][novela] |
| Čistá mzda a jiné příjmy | Částka již určená uživatelem. Kalkulačka její složení nevyhodnocuje. | Čeká. Doložit daň a pojistné, náhrady výdajů, souběh příjmů a více plátců. | Ověřit obě roční znění. | OSŘ § 277 a § 286–289, § 299 | [OSŘ][osr] · [MS – srážky][ms] |
| Životní minimum jednotlivce | 4 860 Kč v sadě pro 2026. | Externě doloženo pro výplaty 2026 (4 860 Kč). Hodnota pro 2027 čeká. | Výplaty od 1. 1. do 31. 12. 2026. | NV č. 595/2006 Sb. § 1, zákon č. 110/2006 Sb. § 2 a příslušná úprava částek | [Nařízení][nz] · [Životní minimum][zivot] · [MS – srážky][ms] |
| Normativní nájemné | 9 430 Kč v sadě pro 2026. | Externě doloženo pro výplaty 2026 (9 430 Kč). Hodnota pro 2027 čeká. | Výplaty od 1. 1. do 31. 12. 2026. | NV č. 595/2006 Sb. § 1, zákon č. 151/2025 Sb. a prováděcí předpisy | [Nařízení][nz] · [Dávka státní sociální pomoci][davka] · [MS – srážky][ms] |
| Energetický paušál | 2 300 Kč v sadě pro 2026. | Externě doloženo pro výplaty 2026 (2 300 Kč). Hodnota pro 2027 čeká. | Výplaty od 1. 1. do 31. 12. 2026. | NV č. 595/2006 Sb. § 1, zákon č. 151/2025 Sb. a prováděcí předpisy | [Nařízení][nz] · [Dávka státní sociální pomoci][davka] · [MS – srážky][ms] |
| Základ povinného a podíl na vyživovanou osobu | 85 % ze součtu, před zaokrouhlením 14 101,50 Kč. Podíl 1/4, tedy 3 525,375 Kč. | Externě doloženo pro výplaty 2026 (koeficient 0,85 a podíl 1/4). Hodnota pro 2027 čeká. | Výplaty od 1. 1. do 31. 12. 2026. | NV č. 595/2006 Sb. § 1 | [Nařízení][nz] · [Novela 548/2025][novela] · [MS – srážky][ms] |
| Započtení vyživovaných osob a manžela či partnera | Počet určuje uživatel. Samostatný vstup eviduje započitatelného manžela nebo partnera podle popisu na stránce. | Čeká. Doložit doklad o důchodu, druh důchodu, osobu oprávněnou z výživného, společné dítě a souběh srážek obou partnerů. | Ověřit obě roční znění. | NV č. 595/2006 Sb. § 1, OSŘ § 278 | [Nařízení][nz] · [MS – srážky][ms] · [ČSSZ][cssz] |
| Hranice plně zabavitelné části a zaokrouhlení | Hranice 31 521 Kč. Součet nezabavitelných částek nahoru na korunu. Díl do hranice dolů na korunový násobek tří. Nadlimitní část celá. | Externě doložena hranice 31 521 Kč pro 2026. Hranice pro 2027, pořadí zaokrouhlení a práce s haléři čekají na potvrzení. | Výplaty od 1. 1. do 31. 12. 2026 pro uvedenou hranici. | NV č. 595/2006 Sb. § 2–3, OSŘ § 278–279 | [Nařízení][nz] · [OSŘ][osr] · [MS – srážky][ms] |
| Přednostní pohledávky a pořadí | Pro maximální srážku jedna či dvě třetiny dle zvoleného režimu. Každý dluh a rozdělení mezi pohledávky jsou mimo model. | Čeká. Doložit seznam přednostních pohledávek, obě třetiny, okamžik doručení a pořadí současně doručených pohledávek. | Ověřit obě roční znění. | OSŘ § 279 odst. 1 a 2, § 280 | [OSŘ][osr] · [MS – srážky][ms] |
| Čtyři exekuce a důchodová výjimka | Přepínač čtyř exekucí. S doloženým důchodem se výjimka vyhodnocuje při třetině pod 1 089 Kč. | Čeká. Doložit rozhodné příkazy a jejich doručení, oprávněné důchody, odvození a výši limitu s DPH, rovnost s limitem. | Ověřit k 31. 12. 2026 i od 1. 1. 2027. | OSŘ § 279 odst. 4–5, vyhláška č. 313/2007 Sb. § 3 a § 7 | [OSŘ][osr] · [Vyhláška][odmena] · [ČSSZ][cssz] |
| Výživné, paušál plátce a pořadí | Samostatné běžné výživné do dostupné srážky. Alokace na dlužné výživné, jiné pohledávky a paušál plátce jsou mimo model. | Čeká. Doložit, jak rozsah a pořadí mění souběh a uplatněný paušál. | Ověřit obě roční znění. | OSŘ § 270, § 279–280 a vyhláška č. 517/2021 Sb. | [OSŘ][osr] · [Vyhláška o paušálu plátce][pausal] · [MS – srážky][ms] |
| Insolvenční splátka, odměna a výdaje | Standardní rozsah dvou třetin s nadlimitní částí nebo splátka podle zadání uživatele. Rozpis používá zadané náklady, výchozí odměna s výdaji 1 089 Kč. | Čeká. Doložit soudní odchylku, náklady s DPH u jednotlivce a manželů, výživné a pořadí dalších plateb. | Ověřit obě roční znění i přechodná ustanovení podle režimu oddlužení. | Insolvenční zákon § 398 a § 406, vyhláška č. 313/2007 Sb. § 3 a § 7 | [Insolvenční zákon][ins] · [Vyhláška][odmena] · [MS – oddlužení][msins] |

Pro rok 2027 ověřte konkrétní hodnoty životního minima, normativního nájemného a energetického paušálu, koeficient pro povinného, podíl na vyživovanou osobu a hranici plně zabavitelné části. Posuďte také dopady zákona č. 152/2026 Sb. a případné další změny, včetně účinnosti a přechodných ustanovení. Lednová výplata prosincové mzdy vyžaduje sadu 2027 podle externě doloženého § 4. U doplatku a výplaty za více měsíců zůstává k ověření vztah k § 286 OSŘ. [MPSV – nařízení][nz-mpsv] · [OSŘ][osr] · [Zákon č. 152/2026 Sb.][zakon152]

## Nezávislé výpočty přes přelom roku

Výsledky níže jsou vypočtené z výslovně uvedených předpokladů. Testy spouštějí stejnou výpočetní logiku jako aplikace. Právně otevřené scénáře v tabulce slouží k porovnání výkladů.

| Scénář | Odvození | Výsledek v PR |
| --- | --- | --- |
| DPN 21. 12. 2026–10. 1. 2027, 40 h týdně, 4 týdny dovolené | V modelu po–pá jde v roce 2026 o 11 kalendářních a 9 modelových pracovních dnů. Při celoročním PP strop uznání neomezuje devět dnů, 261 ÷ 5 dává 52 celých dob a nárok 160 h. | 160 h za 2026. |
| Pokračování DPN do 10. 1. 2027, konec PP 1. nebo 2. 4. 2027 | Lednová část má 10 kalendářních a 6 modelových pracovních dnů. Do 1. 4. zbývá 59 dnů mimo nemoc, tedy 11 celých dob a ⌈11 × 160 ÷ 52⌉ = 34 h. Do 2. 4. má zaměstnanec mimo nemoc přesně 60 dnů a přičte se 6 dnů nemoci, tedy 13 celých dob a 40 h. | 34 h / 40 h jako modelový odhad 2027. |
| DPP 4. 12. 2026–28. 1. 2027 | Oba roky mají po 28 dnech. Prosincových 79,99 h nedosáhne prahu; lednových 80 h tvoří čtyři násobky po 20 h. ⌈4 × 20 × 4 ÷ 52⌉ = 7 h. | 0 h / 7 h. |
| DPP 14. 12. 2026–17. 1. 2027, 80 h v každém roce | Celkem 35 kalendářních dnů, z toho 18 a 17. Ani jeden rok nedosáhne samostatně 28 dní. | 0 h / 0 h. |
| Pravděpodobný výdělek použitý v lednu 2027 | Předchozí čtvrtletí je 1. 10.–31. 12. 2026. Při 20 dnech, 40h stanovené době a vzorku 12 000 Kč ÷ 120 h = 100 Kč/h se použije hranice 148,30 Kč/h. Měsíční přepočet je 148,30 × 40 × 4,348 = 25 792,34 Kč. Při 21 dnech aplikace odkáže na skutečný průměr. | 148,30 Kč/h a 25 792,34 Kč. V prosinci 2026 byl při stejném vzorku výsledek 134,40 Kč/h a 23 374,85 Kč. |
| Prosincová čistá mzda 30 000 Kč, bez vyživovaných osob, výplata 15. 1. 2027 | Lednová výplata vyžaduje sadu 2027. Pro srovnatelnou skutečnou výplatu 31. 12. 2026 se od 30 000 Kč odečte ⌈16 590 × 0,85⌉ = 14 102 Kč. Zbývá 15 898 Kč, srážka jedné třetiny 5 299 Kč a dvou 10 598 Kč. | Pro lednovou výplatu výpočet zastaven. Pro prosincovou výplatu částky souhlasí. |

## Výsledky předprodukčních kontrol

| Kontrola | Výsledek |
| --- | --- |
| Jednotkové testy | Prošlo všech 41 scénářů ve čtyřech souborech, včetně původních 39 scénářů a regresí pro předvyplnění minimální mzdy a exekuční sadu 2026. |
| Dovolená v lokálním Chromium | Při šířkách 320, 375, 768, 771 a 1 366 px prošly nástup (80 h), konec PP (77 h), nemoc (99 h včetně překryvu období) a DPP na přelomu roku (0 h při 79,99 h a 7 h při 80 h). |
| Pravděpodobný výdělek v lokálním Chromium | Ve stejných šířkách prošly oba vstupní režimy, minima 134,40 a 148,30 Kč/h, měsíční přepočty, hranice 21 dnů, ruční úprava hranice a rok bez předvolby. |
| Exekuce v lokálním Chromium | Pro rok 2026 při čisté mzdě 30 000 Kč prošla nepřednostní srážka 5 299 Kč, přednostní srážka 10 598 Kč, běžné výživné 3 500 Kč a zadaná soudní splátka 5 000 Kč. Pro 1. 1., 15. 1. a 31. 12. 2027 se ve všech třech režimech zobrazilo přesné upozornění a zmizel předchozí výsledek i kontrolní rozpis. Návrat na datum výplaty v roce 2026 obnovil výpočet. |
| Lokální podcesta Pages | Všechny stránky, navigace, styly a moduly fungovaly pod `/mzdove.nastroje/` bez chyb skriptů. |
| Externí URL ve zdrojích a dokumentaci, včetně tras publikovaného webu | Před doplněním externích podkladů bylo prověřeno 35 adres. Pět odkazů na GitHub.com vrátilo HTTP 200. U 30 adres, včetně sedmi adres Pages, proxy odmítla vytvořit spojení (HTTP 403 při CONNECT). HTTP stav těchto cílových webů je neznámý. |
| GitHub Pages | GitHub API potvrdilo `built` pro `main:/` a vynucení HTTPS. Viz kontrola veřejné adresy níže. |

## Schválení a následná kontrola

- Před zpřístupněním exekucí pro výplaty roku 2027 doložte parametry a dopady zákona č. 152/2026 Sb. [Zákon č. 152/2026 Sb.][zakon152]
- Po schválení a nasazení ověřte z veřejné sítě HTTP odpovědi stránek na Pages a odkazů, které jsou na nich publikované. Po otevření stránky na podcestě repozitáře vyzkoušejte výpočet, funkční import modulů a mobilní navigaci. GitHub API potvrdilo `built` pro commit `9262b47969951975b491b2ce4b424aa23dab51e1` ze zdroje `main:/` a vynucení HTTPS. API samo neprokazuje funkčnost adresy v prohlížeči. [Veřejná adresa][pages]
- Jednotkové testy ověřují model včetně přelomu roku. GitHub Pages a testy mají nezávislé spouštěče. Stav běhu ověřte přímo u revize určené k publikaci. [Actions][actions]

[sb]: https://e-sbirka.gov.cz/
[psp]: https://www.psp.cz/sqw/tisky.sqw
[zp]: https://e-sbirka.gov.cz/sb/2006/262
[vykon]: https://ppropo.mpsv.cz/X46Dobyposuzovanejakovykonprace
[dpp]: https://ppropo.mpsv.cz/X1Dovolenazakalendarnirokajejipo
[poj]: https://e-sbirka.gov.cz/sb/2006/187
[nemoc]: https://www.cssz.cz/web/cz/nemocenske
[vydelek]: https://ppropo.mpsv.cz/XXI8Prumernyvydelek
[minmzda]: https://mpsv.gov.cz/minimalni-mzda
[nz]: https://e-sbirka.gov.cz/sb/2006/595
[novela]: https://e-sbirka.gov.cz/sb/2025/548
[ms]: https://exekuce.justice.cz/srazky-ze-mzdy-a-jinych-prijmu/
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
[sdeleni]: https://e-sbirka.gov.cz/sb/2026/171
[nz-mpsv]: https://ppropo.mpsv.cz/narizeni_vlady_595_2006
[zakon152]: https://e-sbirka.gov.cz/sb/2026/152/2027-01-01
