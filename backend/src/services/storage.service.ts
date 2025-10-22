import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";
dotenv.config();

const UPLOAD_DIR = process.env.UPLOAD_DIR || "./uploads";
const STORAGE_MODE = process.env.STORAGE_MODE || "local";

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

export async function saveFileLocal(fileBuffer: Buffer, originalName: string) {
  const safeName = `${uuidv4()}_${originalName.replace(/\s+/g, "_")}`;
  const outPath = path.join(UPLOAD_DIR, safeName);
  await fs.promises.writeFile(outPath, fileBuffer);
  return { path: outPath, filename: safeName };
}


export default {
  saveFileLocal
};
