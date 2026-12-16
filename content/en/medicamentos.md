# Parallel work wins time but almost surely breaks the budget

## 1. Executive summary

Neither plan meets both targets with reasonable odds, so the real decision is which target to relax. Running bidding and budget approval in parallel lifts the chance of finishing within 100 days from 26% to 69%, but cuts the chance of staying within $20,000 from 38% to 5%. Both targets are met in 25% of 6,000 simulated runs sequentially and in 5% in parallel. Parallel work saves about 11 days and costs about $3,000 more, roughly $280 per day gained: it pays off only if a day of delay costs more than that (the value of a day is set by the decision owner).

## 2. The problem and the decision

A public entity in a fictional country ("XYZ") must deliver essential medicines within 100 days of 1 July 2025 and within a $20,000 budget. The work has six sequential phases: planning, bidding, budget approval, contracting, production and delivery. The need: decide whether to run bidding and budget approval in parallel to save time, knowing it costs more. Two plans are compared: **E1** sequential and **E2** parallel. Illustrative case; **all amounts are in US dollars (USD)**.

## 3. How it was analyzed

A project risk quantification in five steps:

1. **Model the project.** Six phases in order, each with a duration and a cost. Two plans are modeled: E1 runs them in sequence; E2 runs bidding and budget approval in parallel and adds the extra cost of doing so.
2. **Describe the uncertainty.** Each phase gets a best, a most likely and a worst estimate in days (bidding, for example: 20, 30 and 60) and in daily cost (PERT distributions). Parallel work adds four extra costs, each a share of the bidding and approval cost: extra administrative staff, simultaneous consulting, concurrent IT and rework. All estimates are assumed for this illustrative case.
3. **Simulate.** The computer draws a value for every phase and adds them up, 6,000 times per plan. Each run is one possible version of how the project could unfold.
4. **Read the results as ranges.** Typical (P50) and prudent (P90) duration, finish date and total cost, plus the share of runs that meet 100 days, $20,000, or both.
5. **Find what drives the risk and compare plans.** Bidding explains most of the schedule uncertainty (correlation with total duration about 0.75), followed by production (about 0.5). In the parallel plan, budget approval never sets the finish date: bidding is longer in all 6,000 runs.

**Result.** Run in sequence, the project typically ends in about 106 days and costs about $20,600; in parallel, about 95 days and $23,600. Parallel meets the 100-day target in 69% of runs against 26%, but meets the $20,000 cap in only 5% against 38%. Both targets together: 25% sequential, 5% parallel (6,000 runs each).

| Metric (6,000 runs each) | E1 sequential | E2 parallel |
|---|---|---|
| Duration P50 (95% interval) | 106.0 d (105.7–106.3) | 95.1 d (94.8–95.4) |
| Duration P90 | 119.9 d (119.3–120.3) | 108.3 d (108.0–108.8) |
| P(duration ≤ 100 d) | 25.9% ± 1.1 pp | 68.7% ± 1.2 pp |
| Cost P50 | $20,591 (20,519–20,648) | $23,558 (23,474–23,632) |
| Cost P90 | $23,346 (23,236–23,436) | $27,082 (26,926–27,205) |
| P(cost ≤ $20,000) | 37.8% ± 1.2 pp | 5.0% ± 0.6 pp |
| **P(both targets)** | **24.8% ± 1.1 pp** | **5.0% ± 0.6 pp** |

Baseline: the 100-day and $20,000 targets, with the sequential plan as reference. Denominator: 6,000 runs per plan. Parallel work saves about 11 days and adds about $3,000 (usual range $2,300 to $3,900). In E2, 64% of runs meet the deadline but exceed the budget; 31% miss both; none meet the budget and miss the deadline.

## 4. Recommendations

1. **Value a day of delay first.** Parallel work costs about $280 per day gained ($3,000 for about 11 days). Choose E2 only if a day of delay costs more than that (the value of a day is set by the decision owner).
2. **If the deadline is binding, choose E2 and fund it above the $20,000 cap.** At P90 that is about $27,100. It meets 100 days in 69% of runs, against 26% for E1.
3. **If the budget is binding, choose E1 and plan for delivery near day 106.** It meets the cap in 38% of runs; E2 does in 5%.
4. **Set the confidence level for the budget.** The budget owner decides it. At P90, E1 needs about $23,300 and E2 about $27,100, which is 13% to 15% above the median.
5. **Do not promise both targets.** E1 meets both in 25% of runs, E2 in 5%.
6. **Focus risk mitigation on bidding,** the largest source of schedule uncertainty (correlation with total duration about 0.75).

## 5. Methodology and constraints

**Method.** Monte Carlo simulation: each of the six phases gets a best, most likely and worst case for duration and cost (PERT distributions), and the project is run 6,000 times per plan. Results are read as percentiles (P50 = typical, P90 = prudent) and as the probability of meeting each target. The estimates are assumed for this illustrative case.

**Constraints.**

- Fictional case with assumed estimates; not observed data.
- Targets fixed at 100 days and $20,000; parallel work adds assumed overhead of about $3,000 on average.
- Ranges (about ±1 point) reflect simulation noise only, not errors in the assumptions.
- No real or client data was used.
