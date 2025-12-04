#!/usr/bin/env bun

import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function main() {
  const systemPromptPath = join(__dirname, "system_prompt.md");

  try {
    const systemPromptFile = Bun.file(systemPromptPath);
    const systemPrompt = await systemPromptFile.text();

    const args = process.argv.slice(2);

    const claudeArgs = [
      "claude",
      "--system-prompt",
      systemPrompt,
      ...args
    ];

    const proc = Bun.spawn(claudeArgs, {
      stdin: "inherit",
      stdout: "inherit",
      stderr: "inherit",
    });

    const exitCode = await proc.exited;
    process.exit(exitCode);
  } catch (error) {
    console.error("Error loading system prompt:", error);
    process.exit(1);
  }
}

main();
