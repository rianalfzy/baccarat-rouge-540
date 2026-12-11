import { mkdirSync, writeFileSync } from "node:fs";

// Original inspired-by home blend; measured for a 30 ml bottle.
const recipe = `Home Rouge 540, inspired-by blend (30 ml, 20%): Buy cosmetic fragrance oils/aroma chemicals, perfumer's alcohol, amber glass spray bottle, pipettes and scale from a soap/perfume supplier. Concentrate 6.0 ml: ambroxan 10% solution 1.8 ml; amberwood/woody-amber accord 1.2; ethyl maltol 10% 0.8; saffron accord 0.5; jasmine absolute 10% 0.4; cedarwood 0.4; fir balsam 0.3; oakmoss accord 0.2; sugar-cane accord 0.2; synthetic ambergris accord 0.2. Put base first (ambroxan, amberwood, cedar, fir, oakmoss), then ambergris and sugar, finally saffron and jasmine; swirl, rest 24h. Add 24.0 ml perfumer's alcohol, shake gently. Macerate sealed, dark and cool 14 days, shaking daily first week; rest 48h before judging. If harsh, age 7 more days; if too sweet, next batch cut ethyl maltol by 0.2 ml and add ambroxan solution. Spray 2-3 times on pulse points, never rub. Patch-test first; avoid eyes, broken skin and flames. Store upright away from heat/light; use within 12 months.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
