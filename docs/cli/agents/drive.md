---
id: drive
title: Drive files
sidebar_label: Drive files
slug: /cli/agents/drive
description: "How an agent lists, uploads, and downloads Hippius Drive files through the drive extension, and which steps only the user can do."
---

Read this when the user wants to put files into, or read files from, Hippius Drive, or mentions `hipc-drive` or `hippius drive files`.

`hippius` manages the Drive plan (`hippius drive subscription get`) and moves no file itself. Files and keys belong to the drive extension, a separate program named `hipc-drive` that encrypts and signs each file on this machine; the server holds only ciphertext. Its two groups mount under the drive group: `hippius drive files` and `hippius drive key`. `hippius schema` names it in its `extensions` array, with its install command.

## Installing it

The user installs it, not you; ask them to run:

```text
brew trust thenervelab/tap
brew install thenervelab/tap/hipc-drive
```

`hippius drive files ...` and `hippius drive key ...` run the installed program with the same words; use that form. While it is not installed they exit 2 with code `extension_missing`, send nothing, and the hint names the install command: ask the user to install it and stop. `hippius schema drive files` shows whether it is installed (`extensions[0].installed`) and lists its commands. When `installed` is false, read `extensions[0].problem`: null means the program is not there, so ask for the install; `"kind": "unsafe"` means it is there but `hippius` will not run it (`reason` says why: another owner, or writable by every user), and `"kind": "broken"` means it does not answer as the contract says. For both, ask the user to fix the install or `brew reinstall thenervelab/tap/hipc-drive`, not to install it. The program also runs on its own with the same grammar (`hipc-drive files list work`), but then `hippius` hands it no token.

## What the user sets up, not you

- **The recovery phrase is the only key to every drive.** It cannot be reset, and anyone holding it reads everything stored under it, past and future. Never ask for it in the chat and never put it in a file, a flag, or a variable.
- **Keys are per drive.** The user runs `hipc-drive key import` in their own terminal: it asks for the phrase with hidden input, the user picks the drives an agent may use, and it stores one key per drive under `~/.hippius/drive/`, never the phrase. `key import` refuses to run where nobody can be asked (exit 2 `usage`), so you cannot run it. `key list` and `key status` show what is enrolled; `key delete --drive <label> --yes` removes a drive's key.
- **The limit is real but partial.** A drive key lets you decrypt and sign for that drive only. The token can still list, delete, and unregister every drive of the account until Drive binds tokens to drives, so treat every delete as account-wide.
- Several drives enrolled: pass `--drive <label>` on each files command; with one, it is the default.
- **The extension has its own token.** The user runs `hippius auth login --extension drive --paste` in their own terminal and pastes the account's console token (Drive does not accept a scoped `hipc_pat_` token yet, so it is account-wide); it goes into the profile's drive slot, never the profile's own token, and `hippius` hands the extension only that one. `hippius auth tokens list` shows what is stored, never a value. `hippius auth status` checks the profile's own token: with only the drive slot set it exits 1 `auth`, but its hint says the drive commands run without a login and its `details.extensions` shows the slot, so do not ask the user to sign in for Drive work. `hippius auth logout --extension drive --yes` removes it from this machine (a console token stays valid until the user rotates it in the console); a plain `hippius auth logout` does too.

## Commands

`--help` at every level, and `hippius schema drive files`, list the flags.

| Task | Command |
| --- | --- |
| List a directory | `hippius drive files list work`, and `--all` for every page |
| One file's metadata | `hippius drive files get work/report.pdf` |
| Search every folder | `hippius drive files search invoice` |
| Upload | `hippius drive files upload report.pdf work/report.pdf` |
| Download | `hippius drive files download work/report.pdf out.pdf` |
| A whole tree | `hippius drive files upload ./reports work/reports --recursive` |
| Move | `hippius drive files move work/a.pdf archive/a.pdf` |
| Delete | `hippius drive files delete work/a.pdf --yes` |
| Enrolled keys | `hippius drive key list`, `hippius drive key status` |

`hippius`'s global flags (`--output`, `--json`, `--profile`, `--yes`, `--dry-run`, and the rest of `hippius --help`) mean the same in the extension's commands and nothing else: an output file is the positional argument, never `--output`. The extension acts in the token's own account only: `--account`, `--project`, or `--billing` naming another, or one stored with `hippius account use`, is refused before it runs; pass `--account self` to override a stored one.

Paths are relative and use `/`, with no `..`. A file path with a leading `/` is refused (`usage`); `files list` drops a `/` at either end. Paths are stored in Unicode NFC, so a decomposed (macOS) name is sent as other bytes than given. The server sees paths, sizes, and times in plaintext, so a sensitive name belongs in the file, not its path.

## Output, errors, and safety

The extension speaks as `hippius` does: JSON on a pipe or with `CI` or `AI_AGENT` set, a list as `{"items":[...],"next_page_token":null}`, one JSON error object on stderr, exit codes 0, 1, and 2 only, and the error codes of `hippius schema`'s `errors` array.

- `files delete` and `files upload --overwrite` need `--yes` (`confirmation_required`, exit 2). Ask the user before each: the server keeps no history, so a deleted or replaced file is gone.
- An overwrite is compare-and-swap: if another writer changed the file meanwhile, it fails with `conflict` (exit 1). Look before you rerun.
- `--dry-run` prints the plan, `{"dry_run":true,"plan":[...]}`, and sends nothing.
- `extension_incompatible` (exit 2) means `hippius` and `hipc-drive` are out of step; its hint names the `brew upgrade` the user runs.
- No output, error, or `--debug` line holds the token, the phrase, or a key. Sharing files needs the phrase, so the extension has no shares commands; the user shares from the Drive apps.
