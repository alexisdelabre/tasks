# Radar

A small task app on one markdown file in a GitHub repository. Static files, no server, no account. Open it to try the demo: https://alexisdelabre.github.io/tasks/

## What it does
Pages: Home, Tasks, Timeline, Calendar, Board, Stickies and Activity. A list is a theme, a project with a deadline (`~project by:2026-11-30`), or a group of stickies (`~stickies`): things not to forget. You can hide a list, and change the order of the lists by drag. The interface is a fork of [Gr8r Studio](https://github.com/gr8rstudio/gr8r-studio) (MIT, see `NOTICE.txt`).

The first app is in [`archive/`](https://alexisdelabre.github.io/tasks/archive/). It reads the same file. It also shows the habit lists (`~habits`) and the stock lists (`~stock`), which Radar does not show yet.

## The file
Each `## heading` is a list, each `### heading` a section. One task per line: `- [ ] Title due:2026-10-20 at:18:00 every:week !1 #tag ^id`. Notes and checklist items sit under the task, indented by two spaces. See `archive/demo.md` for every feature. The app keeps every line it does not change, so you can also edit the file by hand, in Obsidian, or with an AI agent.

## Use your own list
1. Create a private repository with a `Tasks.md` at its root. Start from `archive/demo.md` or from one line, `## Inbox`.
2. Create a fine-grained token: Only select repositories → that repository; Permissions → Contents: Read and write.
3. Open the app, then Settings, Sync. Paste the token, the repository (`owner/name`), the branch and the file path. The token stays in your browser and goes only to GitHub.

## Phone reminders
1. Install the ntfy app and subscribe to a long random topic name. Anyone who knows the name can read it.
2. Copy `reminders/notify.mjs` and `reminders/core.mjs` into `reminders/` of your tasks repository, and `reminders/tasks-reminders.yml` into `.github/workflows/`.
3. Add the repository secret `NTFY_TOPIC`. Set your time zone and digest hour in the workflow file.

A task with a time sends a notification at that time. A task with a date and no time shows in the morning digest. The job runs after each change to `Tasks.md` and every 6 hours, and it schedules reminders up to 3 days ahead.

This repository is a deploy target: the source lives in a private repository.
