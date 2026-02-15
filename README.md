# Claude Auto Time

Automatic time awareness for Claude Code. Injects the current date and time into every conversation so Claude always knows the time — no tool calls, no prompting, just works.

## Install

```
/plugin marketplace add Amaculus/claude-auto-time
```

Restart Claude Code after installing.

## What it does

On every session start and every prompt you send, a hook injects the current timestamp into Claude's context:

```
[2026-02-15 01:25] Always start every text response with [YYYY-MM-DD HH:MM] ...
```

Claude sees this and timestamps its responses automatically. You get:

- Current date and time on every message — no tool calls
- Timestamped responses from Claude
- Works silently in the background

## How it works

A single 8-line Node.js script runs on `SessionStart` and `UserPromptSubmit` hook events. It outputs the current date/time as plain text context that Claude reads on every message.

Node.js is the only dependency — and Claude Code already requires it, so there's nothing extra to install.

## Cross-platform

Works on Windows, macOS, and Linux. The hook uses Node.js (not bash, not PowerShell, not Python) because it's the one runtime guaranteed to exist on every Claude Code installation.

**Why not bash?** Claude Code's hook runner uses `cmd.exe` on Windows. Bash scripts fail silently.

**Why not inline `node -e`?** `cmd.exe` splits unquoted arguments on spaces, breaking any non-trivial JS expression. A `.js` file avoids this entirely.

## Token cost

~30 tokens per message. Over 100 messages that's ~3,000 tokens — less than 2% of the 200K context window.

## Uninstall

```
/plugin uninstall claude-auto-time
```

## License

MIT
