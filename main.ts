import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// One instant-noodle upgrade line: a soft egg, chili crisp, butter, scallions and lime.
// 170 characters, one sentence, no trailing newline — inside the 1-180 gate.
// The program clears /output one item at a time; the grader mounts /output, so the
// directory itself is never removed.
const line =
  "Crack a soft egg into the simmering broth, swirl in chili crisp and a knob of butter, then finish with scallions and a squeeze of lime for a silky, restaurant-grade bowl.";

mkdirSync("/output", { recursive: true });
for (const item of readdirSync("/output")) {
  rmSync(`/output/${item}`, { recursive: true, force: true });
}
writeFileSync("/output/entry.txt", line, "utf8"); // no trailing newline
console.log(line);
