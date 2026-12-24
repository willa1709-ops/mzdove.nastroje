# Audit mzdových kalkulaček 2026–2027

> Stav po kontrole dne 24. 12. 2026 uvádí [aktualizace dovolené a pravděpodobného výdělku pro rok 2027](README.md#kontrola-pravidel-pro-rok-2027). Níže jsou zachována dřívější zjištění.

> **Aktualizace 24. 12. 2026.** Dřívější pozastavení srážek pro rok 2027 skončilo po vyhlášení NV č. 297/2026 Sb. a zveřejnění průměru nájemného. Viz [aktuální parametry a zdroje](README.md#legislativní-parametry).

> **Aktualizace po PR #1.** Následující audit zachycuje dřívější stav. Podle [metodiky MPSV](https://ppropo.mpsv.cz/X1Dovolenazakalendarnirokajejipo) a § 213 odst. 3 a § 350a ZP model nyní kontroluje i 28 kalendářních dnů. Pro období 5.–30. 1. 2026 vychází 0 h, při prodloužení do 1. 2. při 40 h týdně a výměře 4 týdny vychází 13 h. Samostatné navazující vztahy model nespojuje.

Stav k 10. prosinci 2026. Výchozí revize `9262b47969951975b491b2ce4b424aa23dab51e1` odpovídala větvi `main` i poslednímu sestavení GitHub Pages. Audit zahrnul dovolenou (nástup, konec PP, nemoc, DPP), pravděpodobný výdělek a exekuce (nepřednostní a přednostní pohledávky, výživné, insolvence).

Na tento přehled navazuje [předprodukční audit](AUDIT-PREDPRODUKCE.md) s maticemi parametrů, scénáři na přelomu roku a rozhodnutím o nasazení.

## Stav legislativního ověření

Výpočty byly porovnány s ručně odvozenými příklady. Úřední zdroje nebyly přímo z Codexu dostupné. Níže uvedené legislativní údaje byly doloženy externě 11. 12. 2026. Úplný rozsah těchto podkladů a otevřené body uvádí [předprodukční audit](AUDIT-PREDPRODUKCE.md).

| Stav | Závěr |
| --- | --- |
| Používané pro rok 2026 | Externě doloženy minimální mzda 22 400 Kč měsíčně / 134,40 Kč/h při stanovené týdenní době 40 h, samostatné roční podmínky DPP a uvedené roční exekuční parametry. |
| Vyhlášené předpisy s účinností v roce 2027 | Externě doložena minimální mzda 24 900 Kč měsíčně / 148,30 Kč/h při stanovené týdenní době 40 h. Exekuční parametry 2027 a dopady zákona č. 152/2026 Sb. čekají na ověření. Aplikace výpočet exekuce pro výplaty 2027 blokuje. [Sdělení č. 171/2026 Sb.](https://e-sbirka.gov.cz/sb/2026/171) · [Zákon č. 152/2026 Sb.](https://e-sbirka.gov.cz/sb/2026/152/2027-01-01) |
| Dosud neschválené návrhy | Jejich aktuální stav zůstal neověřený. Výpočty nepřebírají žádný legislativní návrh. |

Primární zdroje pro ověření znění a data účinnosti

- **Dovolená a pravděpodobný výdělek.** Zákoník práce č. 262/2006 Sb., zejména § 77, 212–216, 223 a 351–358. MPSV popisuje výkon práce, pravidla dovolené u dohod a určování výdělku. [e‑Sbírka](https://e-sbirka.gov.cz/sb/2006/262) · [Doby posuzované jako výkon práce](https://ppropo.mpsv.cz/X46Dobyposuzovanejakovykonprace) · [Dovolená u dohod](https://ppropo.mpsv.cz/X1Dovolenazakalendarnirokajejipo) · [Průměrný výdělek](https://ppropo.mpsv.cz/XXI8Prumernyvydelek)
- **Exekuce.** Občanský soudní řád, zejména § 276–280 a 286–289, nařízení vlády č. 595/2006 Sb. v časovém znění a novela č. 548/2025 Sb. [OSŘ](https://e-sbirka.gov.cz/sb/1963/99) · [Nařízení o nezabavitelných částkách](https://e-sbirka.gov.cz/sb/2006/595) · [Novela](https://e-sbirka.gov.cz/sb/2025/548) · [Ministerstvo spravedlnosti](https://exekuce.justice.cz/srazky-ze-mzdy-a-jinych-prijmu/)
- **Insolvence.** Insolvenční zákon, zejména § 398, a vyhláška č. 313/2007 Sb. o odměně a výdajích insolvenčního správce. [Insolvenční zákon](https://e-sbirka.gov.cz/sb/2006/182) · [Vyhláška](https://e-sbirka.gov.cz/sb/2007/313) · [Kalkulátor Ministerstva spravedlnosti](https://insolvence.justice.cz/kalkulator-splatek/)
- **Návrhy.** Stav legislativního procesu poskytují sněmovní tisky, vyhlášení a účinnost se ověřují v e‑Sbírce. [Poslanecká sněmovna](https://www.psp.cz/sqw/tisky.sqw) · [e‑Sbírka](https://e-sbirka.gov.cz/)

## Exekuční srážky

Repozitář pro rok 2026 používá základ 4 860 + 9 430 + 2 300 = 16 590 Kč, koeficient 85 %, podíl na započitatelnou osobu 1/4 z částky povinného a hranici plně zabavitelné části 1,9násobku základu. Výpočet nejprve sečte částku povinného a podíly, zaokrouhlí součet nahoru na celé koruny a odečte jej od čisté mzdy. Částka do hranice se dělí na celé korunové třetiny, zbytek po dělení zůstává povinnému. Nadlimitní část se přičte celá. Rozsah je jedna třetina při běžné nepřednostní exekuci, dvě třetiny při přednostní pohledávce, čtyřech započitatelných exekucích bez výjimky a pro model výživného či insolvence.

| Samostatně odvozený příklad | Očekáváno | Test |
| --- | --- | --- |
| 30 000 Kč, bez vyživovaných osob | Nezabavitelná částka 14 102 Kč, zbytek 15 898 Kč, třetina 5 299 Kč, korunový zbytek 1 Kč | Shoda |
| 30 000 Kč, nepřednostní / přednostní | Srážka 5 299 / 10 598 Kč | Shoda |
| 30 000 Kč, dvě započitatelné osoby, nepřednostní | Chráněná částka 21 153 Kč, srážka 2 949 Kč | Shoda |
| 14 101,99 / 14 102 / 14 104,99 / 14 105 Kč, bez osob | Srážka 0 / 0 / 0 / 1 Kč | Shoda |
| 45 623 / 45 623,01 Kč, bez osob, nepřednostní | Hranice pro zbytek 31 521 Kč, srážka 10 507 / 10 507,01 Kč | Shoda |
| Čtyři exekuce, doložený důchod, třetina 1 088 / 1 089 Kč | Srážka 1 088 / 2 178 Kč | Shoda |
| 30 000 Kč, běžné výživné 12 000 Kč | Srážka 10 598 Kč, nekryto 1 402 Kč | Shoda |
| 30 000 Kč, insolvence, správce 1 089 Kč, výživné 3 500 Kč | Splátka 10 598 Kč, modelově 6 009 Kč pro ostatní věřitele | Shoda |

Částky s přesností pod haléř původní stránka zaokrouhlovala i při neplatném kroku vstupu. Kalkulačka nyní tyto hodnoty odmítne. Nulová soudní splátka, prázdné pole, nesmyslná částka a překročení čisté mzdy jsou odlišné případy.

**Přelom roku.** Podle externě doloženého § 4 nařízení vlády č. 595/2006 Sb. ve znění od 1. 1. 2026 rozhoduje rok výplaty. Pro prosincovou mzdu vyplacenou v lednu 2027 je třeba použít sadu 2027, pokud se pravidlo dále nezmění. Aplikace zatím výpočet pro tuto výplatu blokuje. Ověřit zbývá dopad případných dalších změn a roční parametry pro výplaty 2027. Otevřené zůstávají podmínky započtení partnera a povinného s důchodem, částku a aplikaci výjimky podle § 279 odst. 5 OSŘ. Kalkulačka očekává už určenou čistou mzdu a započitatelné osoby. Rozdělení podle pořadí, přednost a souběh běžného a dlužného výživného, více plátců, zbývající výše dluhu a paušál plátce přesahují rozsah modelu. Insolvenční rozpis je orientační a soudní částka je vstup od uživatele. [MPSV – § 4 NV č. 595/2006 Sb.](https://ppropo.mpsv.cz/narizeni_vlady_595_2006)

## Pravděpodobný výdělek

Výchozí model bere předchozí kalendářní čtvrtletí. Při 20 odpracovaných dnech poskytne odhad, při 21 odkáže na skutečný průměr. Počet dnů nesmí překročit počet kalendářních dnů, po které pracovní poměr v rozhodném čtvrtletí mohl existovat. Přepočet je kontrolován i při přechodu z roku 2026 na 2027 a v přestupném roce. Hodinová hranice pro stanovenou dobu 40 hodin se předvyplňuje podle roku použití výdělku a lze ji upravit. [MPSV – minimální mzda](https://mpsv.gov.cz/minimalni-mzda)

- **Reprezentativní podklad.** 24 000 Kč za 120 hodin dává 200 Kč/h. Při 40 h týdně je přepočet 34 784,00 Kč za měsíc. Při 12 000 Kč a stejné době vychází 100 Kč/h. Při zadané hranici 134,40 Kč/h je výsledkem 134,40 Kč/h a 23 374,85 Kč za měsíc.
- **Model z měsíční mzdy.** Mzda 40 000 Kč, další složky 2 000 Kč, 40 h týdně a 6,08 h navíc dávají 180 h a 233,33 Kč/h po zaokrouhlení zobrazené hodnoty. Měsíční průměr 40 581,33 Kč vychází z nezaokrouhlené sazby.
- **Výklad a omezení.** Metoda s modelovým fondem je odhad. U konkrétního zaměstnance záleží na obvyklé mzdě, srovnatelnosti podkladů, odměnách za delší období, práci přesčas a použitelné hranici § 357. Zvláštní rozhodná období, změny pracovní doby a případné dopady dalších předpisů je nutné posoudit individuálně.

## Dovolená

| Samostatně odvozený příklad | Očekáváno | Test |
| --- | --- | --- |
| Nástup 1. 7. 2026, 40 h a čtyři týdny | 132 modelových pracovních dnů, 26 celých týdenních dob, 80 h | Shoda |
| Konec PP 30. 6. 2026, 40 h a čtyři týdny | 129 modelových dnů, 25 dob, 76,923… → 77 h | Shoda |
| Nemoc od 26. 3. 2026, 19,1 h týdně | 60 dnů mimo nemoc = 12 dob, po započtení stropu celkem 32 dob | Shoda po opravě |
| DPP v délce 27 / 28 dnů s 80 h | 0 / 7 h | Shoda |
| DPP v délce 28 dnů, 79,99 / 80 / 100 h | 0 / 7 / 8 h | Shoda |

Při nemoci se hranice 12/20 počítají v celých modelových pracovních dnech. DPP započítá pouze celé násobky 20 hodin, včetně hodnot těsně pod dalším násobkem. Překryvy nemocí se započítávají jednou a intervaly se omezují na zadaný výpočtový rok a trvání zaměstnání. Model předpokládá rovnoměrné směny po–pá a zahrnuje všední svátky. Zvláštní pozornost zaslouží souběh započitatelných překážek podle § 216, svátky uvnitř nemoci, návazné dohody a poměr trvající přes přelom roku. Pro ověření poměrného nároku u krátkého pracovního poměru je vhodný hraniční příklad 5.–30. 1. 2026 (26 kalendářních dnů, 20 modelových směn). Projekt dnes vyhodnotí čtyři týdenní doby. Pro DPP je doloženo samostatné roční posouzení 28 dnů nepřetržitého trvání a 80 započitatelných hodin. Otevřený zůstává krátký pracovní poměr a případ více navazujících dohod. [MPSV – dovolená](https://ppropo.mpsv.cz/X1Dovolenazakalendarnirokajejipo)

## Web, soukromí a automatizace

- **Navigace a mobil.** Všechny tři stránky mají stejné pořadí odkazů a vyznačenou právě otevřenou kalkulačku. Exekuce používá společné styly. Při zobrazení nemoci původně celá stránka přetékala na 430 px i při šířce okna 320 nebo 375 px. Tabulka se nyní posouvá uvnitř panelu. Záložky dovolené mají vztah k panelům a ovládání šipkami, Home a End.
- **Datový tok.** Po kontrole kódu a sledování požadavků v lokálním Chromium se výpočtové vstupy zpracovávají v prohlížeči. V testu byly vidět pouze lokální požadavky GET pro stránky a jejich soubory. Kód kalkulaček nepoužívá analytiku, formulářový přenos, webové úložiště ani cookies. Při běžné návštěvě hostitel stále získává údaje nutné pro HTTP požadavek. Konfigurace logů hostitele a chování prohlížeče při obnově relace nebyly součástí tohoto ověření.
- **Odkazy a Pages.** Všechny interní trasy fungovaly v lokálním prohlížeči. Odkaz na repozitář vrátil HTTP 200. Přímý HTTP test Pages a ostatních externích odkazů zastavil proxy. Tento výsledek nepotvrzuje nefunkčnost cílových webů. GitHub API potvrdilo `built`, veřejný web s vynuceným HTTPS, zdroj `main:/` a shodu nasazeného commitu s výchozí revizí. [Web](https://willa1709-ops.github.io/mzdove.nastroje/) · [Nasazení](https://github.com/willa1709-ops/mzdove.nastroje/actions/runs/48447289205)
- **CI.** Workflow spouští `npm test` v Node.js 22 při PR do `main`, pushi na `main` i ručně. Výchozí běh byl úspěšný. Nasazení Pages z větve a workflow testů spouští GitHub samostatně. Repo workflow neurčuje úspěch testů jako podmínku publikace. [Výchozí běh](https://github.com/willa1709-ops/mzdove.nastroje/actions/runs/48447290351)
- **Výsledky testů.** V původní revizi prošlo 33 jednotkových scénářů ve třech sadách. Novější výsledky uvádí předprodukční audit. V Chromium byly prověřeny všechny tři stránky a jejich režimy při šířkách 320, 375, 768, 771 a 1366 px, včetně přepnutí roku, klávesnicové navigace a sledování odeslaných požadavků.
