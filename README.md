# Workbench — bug bounty program workbench

A single-page tool that turns a bug bounty program's scope into a testing plan.

Paste the program link and its scope. Workbench sorts the scope into assets (web app, API,
wildcard domain, mobile, source, host), gives each asset type the tests that matter, tracks
what you tried on each one, scores findings with CVSS 3.1, and writes a submission-ready
report you can paste into the program's form.

## What it does

- **Scope parsing.** One asset per line, straight from the policy page. An "out of scope"
  heading is detected and those assets are listed separately, never mixed in.
- **Per-type checklists.** 21 checks for a web app, 12 for an API, 12 for a wildcard estate,
  12 for a mobile app, and so on, each with a one-line note on how to approach it.
- **Progress that means something.** Per asset and per program, with notes per check.
- **Findings tracker.** Type presets set the CVSS vector and a remediation draft; every
  metric stays editable, and a pasted `CVSS:3.1/...` vector is accepted.
- **Report generator.** Summary, steps to reproduce, impact, remediation and evidence become
  a Markdown writeup with a pre-submission checklist. Copy it or download the `.md`.
- **Optional assistant.** A free Google AI Studio (Gemini) key, stored in your browser only,
  can suggest a severity, tighten a summary, or draft the writeup. Everything else works
  with no key.

## Privacy

Everything lives in `localStorage` in your browser. There is no backend, no account, no
analytics, and no network call except to Gemini when you press an assistant button with a
key saved. The Gemini key is stored under its own key and is never included in a backup
export. Workbench never contacts a target: it is a notebook, not a scanner.

## Run it locally

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`. It is plain HTML, CSS and JavaScript with no build step
and no dependencies.

## Test only what you are allowed to test

Workbench does not grant permission. Test only assets a program lists as in scope, inside
its published policy. When a policy is silent, ask the program before you test.
