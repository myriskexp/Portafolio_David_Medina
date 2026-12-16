# One customer message, three models: turning free text into structured, comparable output

**Page tag:** Course project (adapted lab, IBM RAG and Agentic AI Professional Certificate). Not a client case.

### 1. Executive summary

**What it is.** A web app that takes a customer message and returns five JSON fields: summary, sentiment score (0 to 100), category, recommended next step for the support agent, and a suggested reply. The user picks one of three Claude models (Haiku, Sonnet, Opus) and the app times each call.

**What it shows.** That I can adapt an example from one AI provider to another, make explicit design decisions (a single template, validated output) and document what failed along the way.

**Main result.** On a bank of 24 invented messages, with 3 runs per model (72 calls per model), all three models returned valid JSON in 72 of 72 calls. The category matched the expected one (accepting two categories on the 7 ambiguous messages) in 65 of 72 calls with Haiku (90.3%; 95% interval: 77.8% to 100%), 66 of 72 with Sonnet (91.7%; 79.2% to 100%) and 63 of 72 with Opus (87.5%; 75.0% to 97.2%). Always answering “billing” would get 11 of the 24 messages (45.8%). The intervals overlap: there is no evidence that one model is better than another.

**Key finding.** None of the 216 answers picked the wrong one among the three expected categories; all 22 misses were categories outside the list (“account”, “cancellation”, “sales”, “feedback”), and 18 of them come from two ambiguous messages. So the result measures the design of the prompt and the bank as much as the models.

**Development findings,** with no count of runs: with a 256-token cap the JSON came back cut off and with 1,024 it completed; the models used rejected the temperature parameter (error 400).

**What it does NOT say.** It does not show that the classification works on real tickets (there is no customer data), that one model beats another, or how good the sentiment score is. Cost per message is pending.

### 2. Evidence

- **Flow.** Customer message → template (system prompt + format instructions) → chosen model → JSON validated against a five-field schema → response with call duration.
- **Decisions.** LangChain was kept to preserve the course concepts (templates, chaining, output parser). One template serves all three models. Models are called with system and user roles, without the special markers of the original example.
- **Test bank.** 24 invented messages (12 in Spanish and 12 in English; 17 clear and 7 ambiguous), with the expected category fixed before running. Two categories are accepted on the ambiguous ones. Each message was run 3 times per model: 72 calls per model, 216 in total, with no call errors. The category was normalized with a fixed rule: if exactly one of billing, technical or general appears as a whole word, that is the category; otherwise it counts as off-list and as incorrect.
- **Mean tokens per call.** Input 729 for all three models; output 282 (Haiku), 339 (Sonnet) and 342 (Opus).

| Model | Valid JSON | Accuracy (accepted category) | 95% interval | Exact match | Clear messages | Ambiguous messages | Off-list | Median duration, s (range) | Same answer in 3 runs |
|---|---|---|---|---|---|---|---|---|---|
| Haiku | 72/72 | 65/72 (90.3%) | 77.8% to 100% | 62/72 (86.1%) | 51/51 | 14/21 (66.7%) | 7 | 1.84 (1.17 to 3.76) | 23 of 24 messages |
| Sonnet | 72/72 | 66/72 (91.7%) | 79.2% to 100% | 66/72 (91.7%) | 51/51 | 15/21 (71.4%) | 6 | 3.15 (2.07 to 6.13) | 24 of 24 |
| Opus | 72/72 | 63/72 (87.5%) | 75.0% to 97.2% | 61/72 (84.7%) | 48/51 (94.1%) | 15/21 (71.4%) | 9 | 4.52 (2.38 to 8.15) | 21 of 24 |
| Baseline: “always billing” | n/a | 11/24 messages (45.8%) | n/a | 9/24 (37.5%) | n/a | n/a | n/a | n/a | n/a |

The interval is a bootstrap over the 24 messages (2,000 resamples), because the 3 runs of one message are not independent. The intervals of the three models overlap almost entirely.

### 3. How we know (limits included)

- **Source.** My own adaptation of a course lab, with the customization of the app and its interface done by me; the original lab’s code and text are not republished. Test messages are invented.
- **Small bank, single labeler.** 24 messages written and labeled by me before running; one message weighs 4.2 points. They are not real tickets.
- **What accuracy measures.** All 22 misses are categories outside the billing, technical, general list, the only examples the app’s prompt gives. No model chose wrongly among the three. 18 of the 22 come from two ambiguous messages (an account with a different name, and a cancellation), where all three models answered “account” or “cancellation” because the bank has no such category. Opus answered “feedback” and “sales” on two clear messages, and Haiku once answered “técnico” in Spanish. Accepting those categories would change the figures; that was not done, so the rule is not adjusted after seeing the data.
- **Clear messages.** 51 of 51 calls with Haiku and with Sonnet, 48 of 51 with Opus. With 17 clear messages and no miss, an error rate of up to about 18% per message cannot be ruled out (rule of three: 3/17).
- **No winning model.** The accuracy intervals overlap.
- **Duration.** A single batch, from my network at one time of day; it compares the models with each other, not a general figure.
- **Non-deterministic.** The models used do not accept temperature; answers vary between runs (the same answer in all 3 runs happened in 23, 24 and 21 of 24 messages).
- **Unvalidated sentiment.** The 0 to 100 score is the model’s opinion; there is no reference to compare it against, and it was not measured.
- **Cost.** Pending: no prices are loaded in the analysis.
- **Privacy.** The message text travels to the provider’s API. Do not use it with customer data without reviewing that point.
- **Not a public demo.** The app needs an API key on the server and has no authentication.
- **Code.** [Code on GitHub](https://github.com/myriskexp/support-triage-AI-agent).
