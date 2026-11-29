# Epic Board

Plan a whole product in Kiro, and run your crew like a product team.

Kiro's specs are a great shape for one feature. Once a project grows past a handful of them, the big picture gets hard to see: which specs belong to which part of the product, what's half built, what comes next, and which agent is working on what. The plan ends up living in your head, and every piece of work starts with you opening a session by hand.

Epic Board gives you the layer above specs that product teams already use, and one board to run it from:

- **See your whole product at once.** Every story sits under its epic, in Unplanned, Planned, In progress and Done, read straight from `main`, so the board shows what you actually have.
- **Go from idea to pull request with one click.** Press a card and a Crew conductor writes the story's spec, or builds it task group by task group with a fresh reviewer checking each one.
- **Run several stories at once.** Each card can work in its own worktree, and shows the real state of its work: Needs you, Working, Stalled, Review with a link to the pull request, or Your turn.
- **Stay the product manager.** Approve, answer and steer every story from the chat beside the board. You read specs and merge pull requests, and the crew builds.

This repository has two parts that work together:

1. **[kiro-epics](kiro-epics/)**, a Kiro power that adds epics above your specs: plan a product area as one short page, break it into stories, and start every spec from its epic. It works on its own in Kiro.
2. **Epic Board**, a [Kiro Crew](https://github.com/kirodotdev/KiroCrew) app that shows those epics and stories as a board, and hands a story to a Crew conductor with one click.

## Getting started

1. **Plan with epics in Kiro.** Import the power (Powers panel → **Add Custom Power** → **Import power from GitHub**, with `https://github.com/twotaco/epic-board/tree/main/kiro-epics`). In your project, say **"set up epics in this project"**, then start a spec as usual. Kiro asks which epic it belongs to, talks a new epic through with you, writes it to `docs/epics/` and breaks it into stories. Details are in the [power's README](kiro-epics/README.md).
2. **Build from the board in Crew.** [Install the app](#install), [set up your first project](#set-up-your-first-project), and press **Start** on a card.

![Epic Board in Kiro Crew](docs/images/board.png)

Click a card to start a conductor on that story. It writes the spec, or builds every task group still to do, with a fresh reviewer worker checking each group, and opens one pull request. Its chat opens right beside the board. A card moves to In progress when you start it, and to Done when its work lands on main. With several projects, switch between them from a dropdown and filter any of them by epic.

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

You need Kiro Crew 0.13.0 or later. Pick one way:

- **From Crew's App Store:** open **Discover**, find **Epic Board**, and install it.
- **From GitHub:** on the machine that runs Crew, run

  ```sh
  kirocrew app install https://github.com/twotaco/epic-board --ref v0.2.1
  ```

- **From a local clone**, if you want to change the code: `git clone https://github.com/twotaco/epic-board.git ~/epic-board`, then `kirocrew app install ~/epic-board`.

Then turn it on: open **Library**, press **Enable** on Epic Board, and choose **Trust this app and enable**. Epic Board has a small Python backend, and Crew runs code from a third-party app only once you trust it. The prompt trusts Epic Board alone; every other third-party app stays blocked. Epic Board appears in the sidebar under Apps.

## Set up your first project

The board shows one or more projects. For each one, it needs two things on the Crew machine: a clone of the project's repository, and a Crew folder that points at that clone.

1. **Clone your project onto the Crew machine**, if it isn't there already:

   ```sh
   git clone https://github.com/you/your-project.git ~/your-project
   ```

   The clone needs an `origin` remote. The board reads your plan from `origin`'s main branch and checks it every minute, so push your specs and epics to see them on the board.

2. **Make a Crew folder for it.** In Crew's **Sessions** sidebar, choose **New folder…** and name it (for example "Your Project"). Set its **Project directory** to the clone's full path, such as `/home/you/your-project`; Crew needs a full path, not `~`. Conductors you start from the board are created in this folder, so they work in the right repository.

3. **Choose it on the board.** Open Epic Board and press **Set up projects** (or **Projects** once you have one). Tick your folder, give the project a name, and press **Save**. Leave **Start each story in its own worktree** on, so several stories can run at once.

4. **Start a story.** Click a card, press **Start**, and the conductor's chat opens beside the board. Drag the line between them to make the chat wider or narrower (or focus it and use the arrow keys); the board remembers the width, and a double-click resets it.

### If something isn't right

- **"… is not a git checkout"** when you save: the folder's project directory has no clone in it. Clone the repository there (step 1), or point the folder at your clone (step 2).
- **`app_execution_denied`** instead of the board: the app isn't trusted yet. Enable it again from **Library** and choose **Trust this app and enable**.
- **No cards, or old cards:** the board reads `origin`'s main branch, not your working copy. Push your specs (`.kiro/specs/`) and epics (`docs/epics/`).
- **Start doesn't open a chat:** check that Crew is 0.13.0 or later (`kirocrew --version`).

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
