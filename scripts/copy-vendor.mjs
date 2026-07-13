import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const source = resolve("node_modules/qrcodejs/qrcode.min.js");
const destination = resolve("assets/vendor/qrcode.min.js");

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(source, destination);
