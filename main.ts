// December 18 entry for Boost make.fun's newest posts on X.
// POSTS.json holds today's four public quote posts, added one at a time
// as each one goes up. Running this file copies that list to the
// output folder, byte for byte, and exits with code 0.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entryDirectory = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(destination, { recursive: true });

// No reformatting here: repeated runs must leave identical bytes behind.
copyFileSync(join(entryDirectory, "POSTS.json"), join(destination, "POSTS.json"));

console.log("POSTS.json copied to", destination);
