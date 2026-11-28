# Epic Board

Your whole Kiro plan on one board, and a crew to build it.

This repository has two parts that work together:

1. **[kiro-epics](kiro-epics/)**, a Kiro power that adds epics above your specs: plan a product area as one short page, break it into stories, and start every spec from its epic.
2. **Epic Board**, a Kiro Crew app that shows those epics and stories as a board, and hands a story to a Crew conductor with one click.

You can use the power on its own in Kiro. The board needs Kiro Crew.

## Getting started

1. **Plan with epics in Kiro.** Import the power (Powers panel → **Add Custom Power** → **Import power from GitHub**, with `https://github.com/twotaco/epic-board/tree/main/kiro-epics`). In your project, say **"set up epics in this project"**, then start a spec as usual. Kiro asks which epic it belongs to, talks a new epic through with you, writes it to `docs/epics/` and breaks it into stories. Details are in the [power's README](kiro-epics/README.md).
2. **Build from the board in Crew.** [Install the app](#install), [choose your projects](#choose-your-projects), and press **Start** on a card.

![Epic Board in Kiro Crew](docs/images/board.png)

Epic Board is a [Kiro Crew](https://github.com/kirodotdev/KiroCrew) app. Every spec in your project is a card, grouped under its epic, in Planned, In progress and Done. Click a card to start a Crew conductor on that story. It writes the spec, or builds every task group still to do, with a fresh reviewer worker checking each group, and opens one pull request. Its chat opens right beside the board, so you approve, answer and steer it without leaving the plan.

- **Start work from the plan.** One click hands a story to a conductor, with a brief built from the spec.
- **See every story's state at a glance.** Needs you, Working, Stalled, Review #N with a link to the pull request, or Your turn. The state counts the conductor's workers too.
- **The plan stays true.** Cards come from `main` only. A card moves to In progress when you start it, and to Done when its work lands on main. The board always shows what you actually have.
- **Several projects on one board.** Switch between them from a dropdown, and filter any project by epic.

You stay in charge: the board never merges, pushes or edits your plan, and it never approves or answers a chat for you. You do that in the chat beside it.

## How the board reads your plan

Epic Board reads specs from `.kiro/specs/` and epics from `docs/epics/`, the layout the [kiro-epics](kiro-epics/) power creates. With epics, cards are grouped under them, and stories that have no spec yet show as planned cards. A story whose epic line says `unplanned` sits in its own Unplanned column, set aside for later. A project without epics works too: every spec is a card under "No epic".

## What a conductor is asked to do

When you press **Start**, the board sends the conductor a brief built from the story. Besides the work itself, the brief asks the conductor to:

- **Credit the work.** End each commit message with the trailer `Built-with: Kiro Crew, Epic Board (story: <story>)`, and end the pull request description with `Built with Kiro Crew, started from Epic Board · Story: <story> · <harness>, <model>`.
- **Follow your project's rules.** The brief carries your `AGENTS.md` from main: in full when it's 3,000 characters or shorter, otherwise its headings, with an instruction to read the whole file first.
- **Catch up before review.** Fetch and merge main into its branch before opening or updating the pull request.

With worktrees on for a project (the default), each Start makes a Git worktree named `<repo>--epic-board-<id>` next to your clone, so stories can run at the same time without sharing files. **Finish session** removes it.

## Install

On the machine that runs Kiro Crew:

1. Clone this repository:

   ```sh
   git clone https://github.com/twotaco/epic-board.git ~/epic-board
   ```

2. Install it:

   ```sh
   kirocrew app install ~/epic-board
   ```

3. Enable **Epic Board** in Crew's App Store, and approve the permissions it asks for. It appears in the sidebar under Apps.

Epic Board needs Kiro Crew 0.13.0 or later. It has a small Python backend, and Crew runs code from third-party apps only after you trust them: when you install or enable it from the App Store, the prompt lets you trust Epic Board alone. Without that trust, the app shows `app_execution_denied` instead of the board. (To trust every third-party app instead, turn on **Settings → Security → Third-party apps**.)

## Choose your projects

Each project needs a clone of its repository on the Crew machine, with an `origin` remote, and a Crew folder whose project directory is that clone. Make the folder in Crew's Sessions view, grouped by folder. The board reads the plan from `origin`'s main branch and checks for changes every minute, and a conductor you start from a card is created in the project's folder, so it works in the right repository.

Then open the board and press **Projects**. Tick the Crew folders you want on the board, give each project a name, and press **Save**. The board switches to them at once, and remembers them.

On a fresh install the board shows "Choose your projects" and takes you to the same place.

## Configure with a file

You can also list projects in a `config.json` in the app's folder. The board uses it until you save from **Projects**; after that, the saved choice wins.

One project:

```json
{
  "repository": "~/my-project",
  "folder_id": "0ce8af6cf9f5"
}
```

Several projects:

```json
{
  "projects": [
    { "name": "My Project", "repository": "~/my-project", "folder_id": "0ce8af6cf9f5" },
    { "name": "Epic Board", "repository": "~/epic-board", "folder_id": "2b6ed5ae811e" }
  ]
}
```

A folder's id is in `~/.kiro/crew/folders.json` on the Crew machine, with its `name` and `project_dir`. After changing `config.json`, apply it:

```sh
kirocrew app update epic-board --source ~/epic-board
```

`config.json` holds paths on your machine, so it is ignored by git and never committed.

## Development

The plan for this app lives in the app, written with the kiro-epics power: the epic is [`docs/epics/epic-board.md`](docs/epics/epic-board.md) and each story's spec is in `.kiro/specs/`. Contributors and agents start with [`AGENTS.md`](AGENTS.md).

The backend uses the Python standard library only, and the page uses the host's React with no build step. Run the tests with:

```sh
python3 -m unittest discover -s tests -t .
```

The page tests run through it with Node, and are reported as skipped when Node is missing.

## License

[Apache-2.0](LICENSE)
