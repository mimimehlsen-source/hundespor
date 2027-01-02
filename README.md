# Hundespor

Web-app til sporarbejde med hund. Læg et spor med telefonens GPS, markér genstande
undervejs, og gå sporet igen bagefter: appen viser afvigelsen i meter og
vibrerer, når du kommer mere end 5 meter væk.

## Funktioner

- **Læg spor** – GPS-optagelse med markering af genstande. Startpunktet sættes først, når GPS'en er
  præcis og har ligget roligt i 5 sekunder. Knæk findes automatisk
- **Gå spor** – live afvigelse i meter, venstre/højre-korrektion, vibration ved afvigelse,
  og genstande registreres automatisk som fundet. Kan startes midt på sporet; så tæller kun resten
- **Logbog pr. spor** – sted, bund, vindretning og -styrke, vejr, temperatur, hund/fører og noter.
  Vejret hentes automatisk fra [open-meteo.com](https://open-meteo.com), inkl. luftfugtighed,
  dugpunkt, nedbør og jordfugtighed
- **Sporets forløb** – genereres automatisk ud fra sporets geometri
- **Gemmer undervejs** – lukkes appen, mens et spor lægges eller midt i en gennemgang, kan den gemmes, fortsættes eller
  kasseres fra forsiden
- **Manuel registrering** – en gennemgang, der ikke blev optaget, kan indtastes bagefter og
  tæller med i score og træner. Et spor kan kun gås én gang, så der er én
  gennemgang pr. spor, som kan rettes
- **Fund og tempo** – en genstand registreres som fundet ved 10 sekunders ophold tæt på, fundene bekræftes til sidst og kan, ligesom runderinger, rettes eller tilføjes på en gemt gennemgang,
  og tempoet vises samlet og pr. ben
- **Bip før knæk** – tre korte bip 10 meter før hvert knæk (afstanden kan indstilles)
- **Rundering** – står føreren stille i 3 sekunder (kan indstilles), noteres et stop, som bekræftes til
  sidst som rundering, distraktion eller ingen fejl. Sted, vindretning og tempo inden gemmes.
  Fradraget er 2 point op til 5 sekunder, 3 op til 10 sekunder og 5 derover, uanset sporets længde
- **Genstande bagefter** – genstande, der ikke blev markeret under lægningen, kan sættes ind på
  kortet, flyttes og fjernes
- **Materialer** – hver genstand kan være træ, tekstil, læder, andet, plast eller metal, og
  træneren viser, hvor ofte hvert materiale bliver fundet
- **Resultat og historik** – procent af tiden på sporet, største og gennemsnitlige afvigelse,
  fundne genstande, gemt for hver gennemgang
- **Sværhedsgrad og score** – hvert spor får point efter længde, knæk, sporalder, bund,
  vindretning (modvind vægtes tungest) og vindstyrke, luftfugtighed, temperatur og jordfugt.
  Sammen med hvor stor en del af sporet der blev klaret, giver det en score pr. gennemgang
  og en samlet score
- **DcH-bedømmelse** – gennemgangen omregnes til karakter og point for sporsøg i B-, A- eller E-klassen
  efter DcH's konkurrenceprogram (januar 2024). Et træningsmål, ikke en dommerkarakter
- **Mål i skridt** – alle afstande vises som standard i skridt à 75 cm, som i konkurrence.
  Skridtlængden kan ændres, og man kan skifte til meter i indstillingerne
- **Egen vurdering** – efter hver gennemgang vurderer man, hvor svært sporet var for hunden,
  med en valgfri bemærkning. Vurderingen indgår i trænerens planlægning af næste spor
- **Træner** – foreslår næste spor ud fra historikken: længde, hviletid, antal knæk og genstande
  samt bund, med en trin-for-trin plan for, hvordan sporet lægges. Kun én variabel ændres ad gangen,
  og kun efter en vellykket gennemgang. Dagens vejr indgår i vurderingen
- Virker offline, kan installeres på hjemmeskærmen, eksport til GPX og tekst

## Privatliv

Alle spor, logbøger og positioner gemmes udelukkende i browserens lokale lager på din egen
telefon. De sendes ikke til nogen server. Når vejret hentes, afrundes positionen til ca. 1 km,
før den sendes til open-meteo.com. Automatisk vejrhentning kan slås fra i indstillingerne.

## Krav

Åbnes over https. Giv browseren adgang til din lokation, og hold skærmen tændt under brug –
GPS'en stopper, hvis telefonen låses.
