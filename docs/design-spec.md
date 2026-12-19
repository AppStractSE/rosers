# Rosers designspec

Startsidan är facit. Den här specen beskriver hur startsidan är byggd. Alla undersidor ska byggas av samma delar med samma mått. Om en undersida behöver något nytt: bygg det av mönstren nedan, eller uppdatera specen först.

## Grundregler

- **Återhållsamt, i Potel et Chabots anda.** Mycket luft, få element per vy, inga effekter för effektens skull.
- **Ingen vit eller grå text.** Rubriker är guld (`text-gold`), brödtext är champagne (`text-ivory`) och sekundärtext är mässing (`text-brass`).
- **Hover är mässing eller guld.** En länk i guld blir mässing, och en länk i mässing eller champagne blir guld.
- **Inga knappar med ram eller bakgrund.** Alla knappar är textlänkar med en linje under (`linkClass` / `ArrowLink`).
- **Inga avdelare mellan sektioner.** Sektionerna skiljs åt av luft och bakgrundsfärg, aldrig av linjer.
- **Ingen zoom, ingen hover-zoom och ingen överlagring på bilder.** Det står ingen text på foton.
- **Ingen större typ än tabellen nedan.** Stor typ upplevs som "street".
- **Texten är saklig och torr och ska vara 100 % sann.** Använd bara verifierade källor: boken, main eller Bengt.

## Bakgrunder

| Token | Används till |
|---|---|
| `ink-900` (body) | Grundsidan |
| `ink-800` | Tvådelade band med foto och text (introt) och sidans avslutning (kontakt eller `CtaBand`) |
| `ink-850` | Interaktiva band: citaten och tidslinjen |
| `ink-950` | Sidfoten och menyn |

Varje sida slutar på `ink-800` precis ovanför sidfoten.

## Rytm

| Mellanrum | Mobil | Från md |
|---|---|---|
| Mellan sektioner, inklusive luften under en hero | `py-20` / `mt-20` | `py-32` / `mt-32` |
| Före sidans avslutning och inuti den | `pb-24` / `py-24` | `pb-36` / `py-36` |
| Från sektionsrubrik till innehåll (galleri, kort) | `mt-9` | `mt-16` |
| Från galleri till länken under | `mt-14` | `mt-20` |
| Från eyebrow till rubrik | `mt-6` | `mt-6` |
| Från rubrik till brödtext | `mt-6` | `mt-9` |
| Från brödtext till länk | `mt-6` | `mt-10` |

Sidmarginalen är alltid `px-[max(1.25rem,5vw)]`, via `container-luxe` eller `masthead`.

## Typografi

| Roll | Klass eller komponent | Storlek |
|---|---|---|
| Sidrubrik (h1) | `PageHero` | `text-5xl md:text-7xl`, extralight |
| Sektionsrubrik (h2) | `Heading` (lg) | `text-4xl md:text-5xl xl:text-6xl`, extralight |
| Korttitel (h3) | `EventGallery` / `PhotoPairs` | `clamp(1.65rem, 2.4vw, 2.75rem)`, light |
| Brödtext | `Prose` | `text-lg md:text-xl`, `leading-relaxed`, max `max-w-xl` |
| Eyebrow | `.eyebrow` | 11 px Futura, `tracking-[0.32em]`, versaler |
| Små etiketter (årtal, flikar) | – | 11–12 px Futura, aldrig mindre |

Garamond Premier Pro saknar riktig fetstil, så den används inte. Futura används bara till eyebrows, etiketter och länkar.

## Mönster

1. **Hero.** Startsidan har en hero med foto över hela skärmen. Undersidorna använder `PageHero`: sidrubriken och eventuellt en länk på samma rad, och under dem ett rent foto i full bredd.
2. **Tvådelat band** (Bengt på startsidan, `IntroSplit` och `HistoryList` på undersidorna):
   - Fotot går ut till kanten till vänster, och texten står bredvid på `ink-800`.
   - Texten har `py-16 sm:px-12 lg:px-20 xl:px-28`.
   - Bandet delas från 640 px, så att arkivfoton på 900 px aldrig sträcks över en hel surfplatta.
   - Bandet följer direkt efter en hero med `mt-20 md:mt-32` emellan.
3. **Bildrutnät** (`EventGallery`, `PhotoPairs`, tjänsterna):
   - Fotona går ut till kanten med 4 px mellanrum (`md:gap-x-1`) och `gap-y-12 md:gap-y-20`.
   - Bildtexten står under fotot, vid sidans vänstra marginal, med `pt-5 md:pt-8`.
   - Klickbara kort har vilande sepia (`photo-sepia`) som blir färg vid hover.
4. **Interaktivt band** (citat, tidslinje):
   - Bandet ligger på `ink-850`.
   - Alla varianter delar samma cell, så att höjden aldrig ändras och ingenting hoppar.
   - Foton hämtas först när de visas.
5. **Avslutning.** Startsidan slutar med kontaktformuläret och undersidorna med `CtaBand`. Båda ligger på `ink-800` med `py-24 md:py-36`.

## Bilder

- **Kvalitet:** alla bilder levereras i `q=100`.
- **Små foton:** foton som är 900 px breda får aldrig gå i full bredd. De går som mest i halv bredd, eller i `lg:col-span-7` i en container.
- **Personer:** visa inte mannen med mörkt hår och vit skjorta utan kockmössa. Han finns i `chefs-three`, `team` och `staff003`.
- **Tryckytor:** länkar och knappar är minst 44 px höga. Det gäller även på mobil.

## Fasta delar

- **Sektionen Kunglig hovleverantör:** texten och riksvapnet står kvar som de är.
- **Historiken:** den säger inte "Kunglig hovleverantör" och nämner inte att någon dör.
