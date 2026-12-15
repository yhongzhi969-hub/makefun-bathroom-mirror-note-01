// A note for the bathroom mirror, before the day gets loud.
// Writing it to entry.txt is all this little program does.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const note =
  "You don't have to be the whole sunrise today. Just be the first coffee: warm, necessary, and gone before questions.";

const folder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(folder, { recursive: true });
await writeFile(path.join(folder, "entry.txt"), note, "utf8");
// And say it out loud for whoever runs this by hand.
process.stdout.write(note + "\n");
