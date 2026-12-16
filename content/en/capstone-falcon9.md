# Across 90 launches, Falcon 9 landings improved with experience; a model that gets 17 of 18 right is not enough to decide anything

**Page tag:** Course project (IBM Data Science Professional Certificate, Capstone). Not a client case.

### 1. Executive summary

**What it is.** The final project of IBM’s applied data science course: collect public Falcon 9 launch data, analyze it, and test whether a model can anticipate a successful first-stage landing.

**What it shows.** That I can take a data problem end to end (collection, cleaning, exploration, interactive map, dashboard and model) and communicate the result together with its limits.

**Main result.** Of 90 launches, 60 ended in a successful landing (66.7%; 95% confidence interval: 56% to 75%). The first six launches (June 2010 to January 2014) did not land; successes appear afterwards and become the norm over time.

**Model result, with caution.** The best of four models got 17 of 18 test launches right (94.4%; 95% interval: 74% to 99%). A model that always answered “lands” would get 12 of 18 (66.7%). With so small a sample, the gap between the compared models (15/18 vs. 17/18) is a single launch: it is not evidence that one model beats the others.

**What it does NOT say.** It is not a tool for estimating costs or bidding against SpaceX. No real decision sits behind it; the value of the project is the method and how it is communicated.

### 2. Evidence

- **Data.** 90 Falcon 9 launches with 17 variables (site, orbit, payload, reuse, legs, grid fins, landing pad, etc.). Source: the public SpaceX API (v4), taken from an IBM static copy because the live service did not respond (error 525), plus Wikipedia’s launch table (fixed revision, 121 records).
- **Label.** Success = successful landing (drone ship, ground pad or ocean). Failure = failed landing **or no attempt**. Of the 30 launches labeled 0, only 9 are failed landings and 21 are no attempt or no result: two different things are mixed, and this is declared as a limit.
- **Trend.** None of the first six launches (June 2010 to January 2014) had a successful landing; the first successes are launches 7 and 8 (April and July 2014). The first successful ground-pad landing in the SQL database is 22 Dec 2015. [Pending from David: rate by year with the number of launches per year.]
- **Models.** Logistic regression, SVM, decision tree and KNN, tuned with 10-fold cross-validation on 72 launches and evaluated on 18.

| Model | Test accuracy (n = 18) | 95% interval |
|---|---|---|
| Logistic regression | 83.3% (15/18) | 61% to 94% |
| SVM | 83.3% (15/18) | 61% to 94% |
| KNN | 83.3% (15/18) | 61% to 94% |
| Decision tree | 94.4% (17/18) | 74% to 99% |
| Baseline: “always lands” | 66.7% (12/18) | 44% to 84% |

The intervals overlap almost entirely.

- **Deliverables.** Interactive map (Folium) of the 4 launch sites and their proximity to coast, highway, railway and city; dashboard (Plotly Dash) with site and payload filters.

### 3. How we know (limits included)

- **Source and cutoff date.** A static copy of the SpaceX API made by IBM, and a fixed Wikipedia revision (`oldid=1027686922`). Cutoff date: last launch in the 90-launch table: 5 Nov 2020. Not documented for the Wikipedia revision or the 101-row SQL table. The data are not current.
- **Small sample.** 90 launches; 18 for testing. One launch moves accuracy by 5.6 points. The evaluation was not repeated over other splits of the data.
- **The model was chosen on the test set**, so the 94.4% is optimistic.
- **Information leakage.** (a) Feature scaling was fitted on all the data before splitting (mild leakage). (b) Some variables (legs, grid fins, landing pad, booster serial number) may reveal whether a landing was attempted, which is part of the label. **The effect has not been checked; the model must be re-run without them before the performance is treated as valid.**
- **Reproducibility.** The decision tree uses randomness without a fixed seed; results may vary between runs.
- **Different tables.** The course tables differ in size (90, 56, 101, 121 rows); each figure is cited with its table. In the 56-row table (the dashboard’s) overall success is 24/56 (42.9%); it is not mixed with the 60/90 of the 90-row table. The 90-row table merges CCAFS LC-40 and SLC-40 as “SLC 40”; the 56-row and SQL tables keep them separate.
- **Scope.** A course project using IBM’s data and template. It does not reflect an engagement or a real decision.
- **Code.** Notebooks and dashboard on GitHub: [repository on GitHub](https://github.com/myriskexp/SpaceX-Falcon9-Capstone).
