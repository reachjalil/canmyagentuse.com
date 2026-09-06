---
title: How to tell whether an agent integration is good
description: A practical way to compare MCP, CLI, API and native-agent workflows by task completion, permission boundaries, recovery and results you can inspect.
slug: how-to-evaluate-an-agent-integration
locale: en
seoTitle: How to evaluate an agent integration | Can My Agent Use
socialTitle: Did the agent finish the job?
socialDescription: Measure the result, the recovery and the permission boundary before celebrating fewer tool calls.
llmSummary: "Documentation and methodology guide reviewed September 6, 2026. Evaluate an exact task in a named host, model, account and interface. Separate agent feedback, tool-call acceptance and independently inspected outcomes. Compare context savings alongside omissions, retries and review corrections. Includes a proposed bounded trial; no benchmark or provider action was performed."
audience: Integration builders and people choosing services for an agent workflow.
contentKind: news
status: published
tags: [app-usage, mcp, agent-evaluation, permissions, context-management]
updated: 2026-09-06
published: 2026-09-06
summary: A useful integration helps the agent finish the right task, within the right access, and return something you can check.
---

> “The tool returned success. Did the job actually get done?”

Start there when evaluating an agent integration. A tool can accept a request while the wrong record changes, an email remains undelivered, or a summary leaves out the one fact you needed. A useful comparison names the task and checks its outcome.

This is a proposed evaluation method, informed by primary documentation reviewed September 6, 2026. We have not run a provider benchmark for this guide. It complements the [app selection guide](/news/how-to-choose-apps-for-your-agent): that guide helps you find a documented route; this one helps you decide what evidence would justify relying on it.

## Write the finish line before choosing the interface

For an illustrative read-only task, ask an agent to find the latest approved project decision in a small document collection. Success means returning the correct decision, approval date and source link, acknowledging conflicting drafts, and leaving the collection unchanged. Define how you will establish the correct answer before running the trial.

Keep account creation, connection, purchase and useful work separate. An existing paid account can make a task work without establishing that an agent can sign up or buy the plan. Record the account, resource scope, plan and human setup you supplied.

Choose an interface the actual host can use:

| Route | When to investigate it | What the trial must establish |
| --- | --- | --- |
| MCP tools | The host supports the service's transport and discovery | It discovers the relevant action, understands its inputs, uses the intended identity and exposes a checkable result. |
| MCP Apps | The service supplies an interactive app and the host supports it | The specific app renders and its review/confirmation flow corresponds to the action. Host support alone proves neither. |
| API | The host can make authenticated requests or run your integration code | Scope, pagination, retries and readback are handled correctly; implementation and hosting effort are included. |
| CLI | The agent has a terminal in the environment where the CLI can run | Installation, authentication, output format, exit status and resource selection fit the task. A launcher for an MCP server is not a separate service CLI. |
| Local files | The task concerns accessible files | The selected path, file format, freshness and resulting diff are clear. Local access does not imply remote account access. |

A product's own agent is another workflow to compare, with its own permission and result boundaries. A packaged action can save orchestration work; individual operations can make composition and partial recovery easier. Treat these as design hypotheses to test against the same finish line, not reasons to declare one interface universally better. The [Notion guide](/products/notion) shows why invoking an agent can introduce a different identity boundary from ordinary record operations.

## Keep three kinds of evidence separate

**The agent's report** tells you what it believes happened. A feedback tool can collect confusion, missing actions or unclear inputs. Such reports are useful diagnostic leads, but an agent can miss a failure or explain it incorrectly.

**The execution record** shows exposed calls, parameters, responses, timings and approval events. Keep a task identifier so you can connect a complaint to the relevant run. Store only the data needed for review; remove credentials and avoid retaining private message bodies unnecessarily. If the host does not expose part of a trace, mark that gap instead of reconstructing it as fact.

**The inspected outcome** establishes what the system contains afterward. Read the intended record or artifact using a separately authorized check, compare it with the expected state, and identify unwanted changes. Anthropic's evaluation guide distinguishes the execution transcript from the resulting environment state and explains why repeated trials and grader review matter. Our recommendation is to retain both for an integration decision. [Anthropic: Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents).

For email, acceptance, delivery to a receiving server and a person's reading are separate finish lines. For an unsent draft, a message must also remain unscheduled. See the [email workflow review](/news/can-my-agent-send-email) for concrete service choices and evidence limits.

## Use failures to locate the friction

Record these observations separately rather than compressing them into a star rating:

| Question | Evidence to retain |
| --- | --- |
| Did it find the right action? | Relevant tool discovery and any repeated or abandoned search. |
| Were the inputs understood? | Missing fields, wrong IDs, scope confusion and clarification requests. |
| Did the task finish correctly? | Expected answer/state compared with actual readback; partial completion described explicitly. |
| Could it recover? | The error supplied, corrected inputs, retries and whether a duplicate action resulted. |
| Was access respected? | Credential/resource scope, approvals, denied operations and any out-of-scope disclosure or mutation. |
| Was it efficient? | Total elapsed time, calls, available token/cost measurements and human corrections across the whole run. |
| Was uncertainty honest? | Unsupported success claims, acknowledged omissions and evidence the reviewer could not inspect. |

The reviewed MCP tools specification defines input schemas, optional output schemas and structured results. It distinguishes protocol errors from tool execution failures marked `isError: true`; it also treats tool annotations as untrusted unless supplied by a trusted server. That makes error visibility and host behavior part of a meaningful trial. An annotation describing an action is not enforcement of a credential's scope. [MCP tools specification, revision 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/server/tools).

One high-level tool call may execute many downstream actions. If you measure only the calls visible to the model, label that boundary and collect downstream evidence where available. A confirmation at the first tool does not establish authorization for every later action.

## Count what context savings cost you

Output trimming removes information from a response. Selective retrieval gives the agent a way to request a relevant subset or recover omitted material. They can be combined, but they need different checks: what was excluded, and can the agent discover that it needs more?

Anthropic describes loading tools on demand and filtering intermediate results in code before returning them to the model. That demonstrates an implementation approach; its reported savings are not a measurement of your host or workload. [Anthropic: Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp).

For a proposed small comparison, prepare a fixed document fixture with an approved decision, a newer conflicting draft and one important detail outside the initial excerpt. Run the same task with the full response, a trimmed response and a retrieval route. Keep the model, host, credentials, starting data and success criteria fixed; reset state between independent trials and repeat each condition. Record tool versions, date, trial count and any configuration difference.

Inspect whether each run finds the approved decision and the omitted detail, how it handles the conflicting draft, whether it asks for missing information, and how many extra calls or reviewer corrections follow. Include failed runs in reported totals. Separate model token measurements from provider calls and downstream work; mark unavailable measurements as unknown. Report raw outcomes with sample size, not a universal performance claim from a small fixture.

This proposed comparison is useful before buying into a context-saving claim. It does not establish a result for any named compression tool, and we have not executed it here.

## Make the next decision small

Try one bounded read-only job in a permitted test environment. Save the exact request, setup, expected result, observed calls, final answer and independent check. Add a known missing-data or denied-access case so an honest stop can count as the correct behavior.

If you later evaluate writes, authorize that separate scope, define the allowed resources and amount of change, and decide how to detect duplicates and restore test state. Keep real purchases, sends and account operations outside a preparation-only trial.

Use the [product catalog](/products) to shortlist documented interfaces, and the [methodology](/methodology) to understand evidence labels. A service record can justify trying a route. Your dated task evidence should justify depending on it.

**Founding sponsor: OpenWork.** OpenWork supports this publication. Sponsorship does not purchase a result or establish that the proposed trials were performed. [How sponsorship works →](/sponsors)
