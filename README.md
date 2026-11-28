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
2. **Build from the board in Crew.** [Install the app](#install), [choose your projects](#choose-your-projects), and press **Start** on a card.

![Epic Board in Kiro Crew](docs/images/board.png)

Click a card to start a conductor on that story. It writes the spec, or builds every task group still to do, with a fresh reviewer worker checking each group, and opens one pull request. Its chat opens right beside the board. A card moves to In progress when you start it, and to Done when its work lands on main. With several projects, switch between them from a dropdown and filter any of them by epic.

You stay in charge: the board never merges, pushes or edits your plan, and it never approves or answers a chat for you. You do that in the chat beside it.

## How the board reads your plan

Epic Board reads specs from `.kiro/specs/` and epics from `docs/epics/`, the layout the [kiro-epics](kiro-epics/) power creates. With epics, cards are grouped under them, and stories that have no spec yet show as planned cards. A story whose epic line says `unplanned` sits in its own Unplanned column, set aside for later. A project without epics works too: every spec is a card under "No epic".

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

Epic Board has a small Python backend, and Crew runs code from third-party apps only after you allow it. Turn on **Settings → Security → Third-party apps** first, or the app shows `app_execution_denied` instead of the board.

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
