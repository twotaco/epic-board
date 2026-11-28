# Kiro Epics

Kiro's specs are a great shape for a feature. This power adds the level above, so you can plan a whole product in Kiro, and keeps your specs true as you iterate.

- **Epics.** A large area of your product, written as one short page in `docs/epics/` after a real conversation with Kiro: it reads your project, comes back with a point of view, asks a few good questions, and then breaks the epic into stories.
- **Stories.** A story is an ordinary Kiro spec. Start a spec the way you always do, and Kiro first asks which epic it belongs to: pick one, create one, or go without.
- **GoodVibes.** Once you can see what you built, you will ask for a tweak here and a change there. GoodVibes remembers each request, and `/good-vibes` turns the ones that changed what your product does into spec updates for you to approve.
- **One place for every requirement.** When new work changes something an existing spec describes, Kiro updates that spec instead of restating it in the new story. Nothing is described twice.

## Install

In Kiro, open the Powers panel, choose **Add Custom Power**, then either:

- **Import power from GitHub** with `https://github.com/twotaco/epic-board/tree/main/kiro-epics`, or
- **Import power from a folder** and pick this folder in a clone of the repository.

## First steps

1. In each project, say **"set up epics in this project"** once. Kiro adds one steering file, `.kiro/steering/epics.md`, so every spec you start there begins with its epic, whatever words you use to start it. Without it, Kiro switches this power on only when your request matches one of its keywords.
2. Start a new spec as usual. Kiro asks which epic it belongs to. In a new project, choose **Create a new epic**.
3. Talk it through. Kiro writes the epic and breaks it into stories.
4. Pick a story and carry on with Kiro's normal requirements, design and tasks.
5. When you want GoodVibes, type `/good-vibes`. The first time, it offers to add a capture hook. From then on, run it whenever you like to bring your specs up to date.

## What it adds to your project

| File | Added by | Purpose |
|---|---|---|
| `docs/epics/*.md` | You and Kiro | One page per epic |
| `.kiro/steering/epics.md` | Added by "set up epics", or by your first spec | Makes every new spec start from its epic |
| `.kiro/hooks/good-vibes.json` | Offered by `/good-vibes` | Saves each request to `.goodvibes/`, with no credits and no wait. Needs Node.js |
| `.goodvibes/` | The hook | Your raw requests. Added to `.gitignore`, never committed |

## Optional extras

Two extras in [`extras/`](extras/) round it off. Copy them into your project's `.kiro/` folder if you want them:

| Copy | To | What it does |
|---|---|---|
| `extras/agents/epic.md` | `.kiro/agents/epic.md` | An `epic` agent in the agent picker, for planning sessions that only touch `docs/epics/` |
| `extras/hooks/story-needs-epic.json` | `.kiro/hooks/` | When Kiro creates a spec, lists any spec that is in no epic. A shell command, so no credits |
| `extras/scripts/check-epics.sh` | `.kiro/scripts/` | The script that hook runs |

## Skills

- `epic-page`: discuss and write an epic.
- `story`: start every new spec from its epic.
- `good-vibes`: sync specs with the changes made while iterating, and set up capture.

Built during Kiroween 2026 for Animates. The [Epic Board](../README.md) in this repository shows the same epics and stories as a board in Kiro Crew.
