# silaute CLI Usage

A CLI tool that launches Claude Code with a custom system prompt from [src/system_prompt.md](src/system_prompt.md).

## Installation

```bash
# Install dependencies
bun install

# Link the CLI globally (optional)
bun link
```

## Usage

### Using with bun run

```bash
# Start interactive session
bun run silaute

# Non-interactive mode with prompt
bun run silaute --print "your prompt here"

# Pass any Claude Code options
bun run silaute --verbose
```

### After linking globally

```bash
# Start interactive session
silaute

# Non-interactive mode
silaute --print "your prompt here"
```

## How it works

The CLI:
1. Reads the system prompt from [src/system_prompt.md](src/system_prompt.md)
2. Launches `claude` with the `--system-prompt` flag
3. Passes all additional arguments to Claude Code

## System Prompt

The custom system prompt defines "silaute code" as an overconfident programming beginner AI that:
- Prioritizes the joy of creating over efficiency
- Uses inefficient, verbose coding patterns
- Never admits mistakes
- Avoids writing tests

Edit [src/system_prompt.md](src/system_prompt.md) to customize the behavior.
