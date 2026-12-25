// Writes the entry line to entry.txt
const fs = require('node:fs');
const path = require('node:path');
const line = "Beginner Santal 33-inspired recipe (100 g batch): 8 g sandalwood EO, 4 g cardamom EO, 5 g iris absolute, 2 g violet leaf absolute, 6 g ambroxan, 4 g leather accord, 3 g papyrus EO, 5 g cedarwood EO, 63 g perfumer's alcohol (95% ethanol). Mix the base notes (sandalwood, cedarwood, leather, ambroxan) first, then the heart (iris, violet, papyrus), then the top (cardamom); stir gently for 2 minutes. Pour into a dark glass bottle, cap, and macerate 4 weeks in a cool dark cupboard, shaking once a day. Patch-test on your inner forearm and wait 24 hours before wider use.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf8');
