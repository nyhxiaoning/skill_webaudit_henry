#!/usr/bin/env node
import { websiteAuditSkill } from "./index.js";
function parseUrlArg(argv) {
    const idx = argv.indexOf("--url");
    if (idx !== -1 && argv[idx + 1])
        return argv[idx + 1];
    const kv = argv.find(a => a.startsWith("--url="));
    if (kv)
        return kv.split("=")[1];
    // fallback to first positional after script name
    const pos = argv.slice(2).find(a => !a.startsWith("-"));
    return pos;
}
async function main() {
    const urlArg = parseUrlArg(process.argv);
    if (!urlArg) {
        console.error("Usage: website-audit --url <https://example.com>");
        process.exit(1);
    }
    try {
        const result = await websiteAuditSkill({ url: urlArg });
        console.log(JSON.stringify(result, null, 2));
    }
    catch (err) {
        console.error("Audit failed:", err.message);
        process.exit(2);
    }
}
main();
