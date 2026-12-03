// v2: thunk-compiled spreadsheet evaluator.
// The evaluator source is Brotli-11 compressed and stored base64 in
// the sibling file 'd'. This stub decompresses it and runs it with
// the Node fs module, so it can read input workbooks and write outputs.
// Contract: reads /input/<id>/workbook.txt (or MAKEFUN_INPUT_DIR),
// writes /output/<id>/values.txt (or MAKEFUN_OUTPUT_DIR).
import * as F from 'node:fs';
import { brotliDecompressSync as B } from 'node:zlib';
const src = B(Buffer.from(F.readFileSync(new URL('d', import.meta.url), 'utf8'), 'base64')).toString('utf8');
new Function('F', src)(F);
