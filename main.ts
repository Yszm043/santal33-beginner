// Writes the entry line to entry.txt
const fs = require('node:fs');
const path = require('node:path');
const line = "Beginner Santal 33-inspired perfume (100 g batch)\nBase: 6 g sandalwood EO, 3 g cedarwood EO, 2 g leather accord, 2 g ambroxan.\nHeart: 2.5 g iris (orris) absolute, 1.5 g papyrus EO, 1 g violet leaf absolute.\nTop: 2 g cardamom EO.\nAlcohol: 80 g perfumer's alcohol (95% ethanol). Total: 100 g.\nSteps: 1) Pour the base oils into a dark glass bottle and swirl gently. 2) Add the heart oils, then the cardamom. 3) Add the alcohol, cap, and shake for 1 minute. 4) Macerate 4 weeks in a cool dark cupboard, shaking once a day. 5) Patch-test on your inner forearm and wait 24 hours before wider use.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf8');