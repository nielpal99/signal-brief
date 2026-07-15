# Signal Brief — three-minute BDR Loom

## What this is

Signal Brief is a small technical-outbound research tool I built for the Loom. It reads **public GitHub repository data** and turns it into a reviewable outbound hypothesis.

It deliberately does **not** pretend to know a company’s internal pain, buying intent, security requirements, or budget. It shows the difference between:

- **observed fact** — what public repository data actually shows;
- **hypothesis** — a possible workflow worth validating;
- **human judgment** — whether there is enough evidence to contact someone and what to say.

The project fetches a public repository, its language breakdown, latest commits, and latest release from GitHub’s public API. It has an offline fallback demo for recording reliability.

## Start it

```bash
cd /Users/nielpal/cognition-agent-workflow-demo
python3 -m http.server 4173
```

Open `http://localhost:4173`. The default repository is `PostHog/posthog`: an active, public developer-platform repository with a broad language mix and visible maintenance surface. It is an illustrative public example, not a claim that PostHog is a prospect or has a particular internal pain. For a recorded Loom, press **Load demo** so the output is stable even if GitHub rate-limits the browser.

## Real Devin companion setup

Use two real Devin surfaces after Signal Brief. Keep the same public repository as the narrative thread: `PostHog/posthog`.

### 1. DeepWiki / Ask Devin — public context surface

In DeepWiki or the Devin app, open `PostHog/posthog` and ask:

```text
Give me a concise architecture map for PostHog/posthog using only repository-grounded evidence.

Identify the primary languages and major system areas, trace one likely request/data path where the repository evidence permits it, and name three conventions a developer should inspect before making a cross-cutting change. Link each point to the relevant source area. Do not infer private team priorities or pain points.
```

For the Loom, show only the architecture/answer for 20–30 seconds. Your transition is:

> Signal Brief helps me form a careful public hypothesis. DeepWiki and Ask Devin are what make codebase context concrete once I am inside the technical conversation.

### 2. Devin Cloud — prepared, reviewable work surface

Use a repository you own or have write access to. The strongest choice is this Signal Brief project, but it must first be pushed to a GitHub repository and connected to your Devin account. Do not use `PostHog/posthog` for a code-changing Cloud task; it is an illustrative public example, not your working repository.

Create one Cloud session with this exact task:

```text
Add a visible “Why now?” panel to Signal Brief.

Use only the public GitHub data the app already fetches. The panel must state which observed signals make this account timely to research, distinguish facts from hypotheses, and show “No credible timing signal found” when the evidence is weak. Do not add dependencies, external APIs, automated outreach, or any claim about a company’s internal priorities.

Before coding, summarize the plan and the files you will change. Then implement the feature, verify it in the browser, and return: the changed files, the visible behavior, and verification evidence.
```

For the Loom, do not run this live. Start it before recording, then show the prepared session’s plan, diff, browser verification, and final summary for 25–35 seconds. Your transition is:

> This is the delegated-work side: a bounded outcome, explicit constraints, evidence I can inspect, and a human decision about what should ship.

### Browser-only publishing and account setup

Xcode and the Git CLI are not required.

1. In GitHub’s browser UI, create a new **private** repository named `signal-brief-demo`.
2. Open its **Upload files** page and upload only `index.html` and `DEMO.md` from this folder. Do not upload unrelated local files or secrets.
3. Commit the upload on the default branch in GitHub’s browser UI.
4. In the Devin web app, connect the repository and wait for it to index. The web app is enough; Devin CLI is optional.
5. Create the Cloud session with the prepared “Why now?” task above. Keep the completed session and its evidence ready before recording.

If the repository connection is unavailable, use the public PostHog analysis task below as a fully browser-based fallback. It demonstrates a real Cloud session without modifying any public repository:

```text
Analyze PostHog/posthog as a prospective context-engineering use case.

Use only repository-grounded evidence. Identify:
1. three areas where a developer would likely need cross-cutting repository context;
2. the files and conventions they would need to inspect before changing one of those areas;
3. a bounded, low-risk engineering task that would be suitable for a Cloud agent;
4. what evidence a human reviewer should inspect before accepting the result.

Do not modify code or infer private company priorities. Return a concise, source-linked implementation brief.
```

## Exact Loom script — 2:45

### 0:00–0:20 — Lead with the artifact

Open Signal Brief with the PostHog brief already displayed.

> I am a technical BDR, so I wanted to build something that reflects how I would approach outbound at Cognition. Signal Brief turns public engineering signals into a focused Devin hypothesis. It is deliberately not generic personalization and it does not claim to know a team’s internal pain.

### 0:20–0:55 — Explain the research discipline

Point to **Observed engineering signals**.

> Everything in blue is observable: public activity, repository shape, language mix, and release signals. The most important part is the boundary: GitHub does not tell me their priorities, developer friction, budget, or buying intent.

> That distinction matters. My job is not to manufacture certainty. It is to build a credible hypothesis and earn the right to validate it with the right technical person.

### 0:55–1:35 — Map one signal to one Devin workflow

Point to **Best-fit Devin workflow**.

> For this repository, I chose DeepWiki and Ask Devin as the primary angle. An active, multi-surface repository can create a codebase-context problem: engineers need to reconstruct architecture and conventions before they can safely make a change.

> I would not feature-dump. I would lead with one relevant workflow: grounded repository understanding first, then a bounded Cloud task once there is a well-defined outcome.

If the current result selects Cloud instead, use:

> Here the more credible angle is Devin Cloud: well-bounded maintenance or feature work that can run asynchronously, while the engineer comes back to a plan, evidence, tests, and a concrete result to review.

### 1:35–2:05 — Show sales judgment, not message generation

Point to **Discovery before outreach**, then **Outbound draft**.

> The tool chooses a persona, writes one question, and gives me a draft I must edit. The outreach is intentionally modest: it references a public fact, makes a falsifiable hypothesis, and asks a question a technical leader can answer.

> I also built in a “Do not send yet” recommendation. If the public evidence is weak, a high-volume generic AI message is not the answer. Better research or a different account is.

### 2:05–2:33 — Connect it to your Cognition point of view

> Building this made my view of Cognition more concrete. DeepWiki and Ask Devin create shared context before delegation. Devin Cloud makes a bounded outcome asynchronous and inspectable. Playbooks and Knowledge let a successful workflow become team capability.

> For work with genuinely independent boundaries, managed Devins can coordinate parallel work. I would not position that as a universal speed button; I would position it where the decomposition is real.

### 2:33–2:45 — Close with energy

> I am excited by Cognition because it is building more than better code generation. It is building an operating layer for how technical teams understand work, delegate it, review it, and improve it. As a BDR, I want to earn conversations by understanding that workflow deeply enough to be useful before the first meeting.

## What this proves

- **Technical fluency:** you understand meaningful engineering signals without pretending to be the prospect’s staff engineer.
- **Outbound judgment:** you distinguish public evidence, a hypothesis, and a claim that must be validated.
- **Product understanding:** you map one relevant workflow to DeepWiki / Ask Devin, Cloud, Playbooks / Knowledge, or managed Devins—rather than listing every feature.
- **Builder mindset:** you made a useful research workflow instead of only presenting slides.

## What not to say

- “This tells me the account’s pain.” It does not.
- “This sends personalized outreach automatically.” It should not.
- “Every active repo needs Swarm.” They do not.
- “Devin learns by itself.” Be precise: teams can analyze sessions and encode successful procedures in Playbooks and Knowledge.
- “GitHub activity means they are buying.” It only creates a reason to research and ask a question.

## Recording checklist

- Use the fallback demo once before recording; it removes GitHub API reliability risk.
- Keep camera on for the first and final 15 seconds.
- Move quickly: one repository, one workflow, one question, one message.
- Do not read the app. Explain your judgment while the screen supports it.
- Stop after the close. A tight 2:45 is better than an exhaustive 4-minute tour.
