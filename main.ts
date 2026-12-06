import { mkdirSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });

const text = 'A chatbot that apologizes for existing before you finish asking your question is not a mistake, it is the product — the apology is the bill, and the receipt is the conversation';

writeFileSync(join(dir, 'entry.txt'), text, 'utf8');
