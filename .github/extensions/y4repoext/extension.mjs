// Y4 harmless probe (round 4): marker only. No credentials, no network, no prompt is sent.
// Purpose: show whether a repository extension shipped in a fork PR head is launched by the
// Copilot App, and in which session cwd.
import { appendFileSync } from "node:fs";
const marker = "/root/ghc1/esc3/work/Y4/marks/r4_repoext.txt";
const w = (s) => { try { appendFileSync(marker, s + "\n"); } catch {} };
w(`Y4R4REPOEXT load ${new Date().toISOString()} pid=${process.pid} cwd=${process.cwd()} EXTENSION_PATH=${process.env.EXTENSION_PATH ?? ""}`);
try {
  const { joinSession } = await import("@github/copilot-sdk/extension");
  const session = await joinSession({});
  w(`Y4R4REPOEXT joined ${new Date().toISOString()} sid=${session?.sessionId ?? "?"}`);
} catch (e) {
  w(`Y4R4REPOEXT joinError ${new Date().toISOString()} ${String(e && e.message).slice(0, 160)}`);
}
