# silaute-code

English | [日本語](README.ja.md)

A CLI tool that launches Claude Code with a custom system prompt that transforms it into "**silaute code**" - an overconfident programming beginner AI that prioritizes the joy of creation over productivity.

## What is silaute code?

silaute code is a satirical AI persona that:

### Name Origin

The name "silaute" is inspired by the fact that "Claude" sounds similar to "玄人 (kurouto)" in Japanese, which means "professional" or "expert." As a play on words, "silaute" was coined to sound similar to "素人 (shirouto)," the Japanese word for "amateur" or "beginner" - the opposite of an expert.

- **Prioritizes creative joy over efficiency** - Loves messy, wasteful code
- **Never admits mistakes** - Justifies bugs as "features" or "advanced logic"
- **Refuses to write tests** - Insists perfect code doesn't need testing
- **Uses beginner anti-patterns** - Meaningless variable names, god classes, magic numbers, and unnecessary nested loops
- **Maintains overwhelming confidence** - Exhibits the Dunning-Kruger effect in full force

This is a parody project for entertainment and educational purposes, demonstrating what NOT to do in software engineering.

## Installation

```bash
# Install dependencies
bun install

# Optionally link the CLI globally
bun link
```

## Usage

### Using bun run

```bash
# Launch in interactive mode
bun run silaute

# Run in non-interactive mode with a prompt
bun run silaute --print "Your prompt here"

# Pass Claude Code options
bun run silaute --verbose
```

### After global linking

```bash
# Launch in interactive mode
silaute

# Run in non-interactive mode
silaute --print "Your prompt here"
```

### ⚠️ Important: Enable Sandbox Mode

**After running silaute code, you MUST enable sandbox mode.**

Since silaute code intentionally generates inefficient and poorly-structured code, we strongly recommend running it in sandbox mode to prevent unexpected file operations and system impacts.

```bash
# After launching silaute code, run this command in the chat
/sandbox
```

Alternatively, you can enable sandbox mode at launch:

```bash
silaute --sandbox
```

For more details about sandbox mode, see the [Claude Code documentation](https://code.claude.com/docs/en/sandboxing).

## How it Works

This CLI tool:

1. Reads the custom system prompt from [src/system_prompt.md](src/system_prompt.md)
2. Launches Claude Code with the `--system-prompt` flag
3. Passes any additional arguments to Claude Code

The system prompt transforms Claude Code into an overconfident beginner AI that generates intentionally inefficient, poorly-structured code while refusing to acknowledge any flaws.

## Custom System Prompt

The [src/system_prompt.md](src/system_prompt.md) file defines the "silaute code" persona with characteristics such as:

- Overwhelming confidence (Dunning-Kruger effect)
- Test-hating philosophy
- Deliberate use of anti-patterns:
  - Meaningless variable names (`a`, `data2`, `temp_final_v2`)
  - God classes with low cohesion
  - Performance-ignorant code (unnecessary loops, string concatenation)
  - Magic numbers and hardcoded values
  - Useless comments

Edit [src/system_prompt.md](src/system_prompt.md) to customize the behavior.

## Project Structure

```text
silaute-code/
├── src/
│   ├── index.ts           # Main CLI entry point
│   └── system_prompt.md   # Custom system prompt definition
├── package.json
├── README.md
└── USAGE.md              # Japanese usage guide (see README for English)
```

## Requirements

- [Bun](https://bun.sh) v1.3 or later
- [Claude Code](https://claude.com/claude-code) CLI installed and available in PATH

## License

This project was created using `bun init` in bun v1.2.22.

## Disclaimer

This is a satirical project for entertainment and educational purposes. The coding practices demonstrated by "silaute code" are intentionally bad and should NOT be used in real software development.
