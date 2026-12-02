import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// Six inches from the mist, and still the driest thing in the room.
const line = "Your humidifier misted your sinuses all week, six inches from my leaves. I remain unwatered.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
