import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });

const line = "hotfix: friday's deploy passed every test because staging was still running thursday's build";

writeFileSync(join(out, "entry.txt"), line, "utf8");
