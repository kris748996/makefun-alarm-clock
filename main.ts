// Alarm clock one-sentence entry: write the sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const sentence = "For nine years you slapped me silent at 6:30, cursed me for your 7:45 panic, and called it my fault — so this morning I took unpaid leave to watch your \"five more minutes\" plan run the house without me.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n");
