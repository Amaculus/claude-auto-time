# Claude Auto Time

A Claude Code plugin that injects the current date and time into every conversation. Claude reads the timestamp from its context instead of running a tool call.

## Install

```
/plugin marketplace add Amaculus/claude-auto-time
```

Restart Claude Code after installing.

## How it works

A hook fires on `SessionStart` and `UserPromptSubmit`. It runs a small Node.js script that prints the current date/time as plain text into Claude's context. Claude sees something like:

```
[2026-02-15 01:25] Always start every text response with [YYYY-MM-DD HH:MM] ...
```

The instruction tells Claude to prefix its responses with a timestamp. It follows this most of the time. It's not enforced at the UI level since hooks can't modify rendering.

## Why Node.js

Claude Code requires Node.js, so it's already installed for every user. Bash scripts don't work on Windows because the hook runner uses `cmd.exe`. PowerShell has encoding issues. Python isn't guaranteed to be installed. Node is the one thing that works everywhere.

The script is in a `.js` file rather than inline `node -e` because `cmd.exe` splits unquoted arguments on spaces, which breaks any expression longer than one word.

## Token cost

About 30 tokens per message. Over a 100-message conversation that adds up to roughly 3,000 tokens, or about 1.5% of the 200K context window.

## Uninstall

```
/plugin uninstall claude-auto-time
```

## License

MIT
