# Eight candidate profiles help target vacancies, but one in five candidates cannot be read

## 1. Executive summary

The 10,348 candidates fall into 8 segments that help target vacancies, but 2,108 of them (20.4%) cannot be read: they sit in two "no declared experience" segments where 99% left the experience field empty, so the data cannot tell "no experience" from "did not fill it in". The clearest group is the bilingual professionals (10.6%, 1,095 candidates), with English averaging 2.4 of 4 against 0.3 overall. The 8 segments form 4 families: experienced core 44.8%, entry talent 35.9%, specialized 10.6% and intensive search 8.6%. The solution holds up under resampling (agreement index 0.92 on average, 0.71 in the worst of 20 runs), but the groups overlap: this is a useful typology, not sharply separated groups. Fix the form first, and use the segments to organize outreach, never to screen people out.

## 2. The problem and the decision

A recruiting operation that hires through an online job board in Colombia receives thousands of applications a month and treats them as one pool. The need: decide how to channel vacancies and outreach by candidate profile, and whether the candidate data is good enough to do it. Base: 10,348 pseudonymized candidates from a single month in 2025. Real data, with no names, documents or contact details; only aggregated results are published.

## 3. How it was analyzed

A customer segmentation in six steps:

1. **Prepare and validate.** 10,349 pseudonymized rows, with automatic checks (unique candidate code, no empty values, no personal-data columns). One row with fields shifted at the source was excluded: 10,348 remain.
2. **Choose variables.** Seven: age (capped at 55, the 99th percentile), schooling (0 to 8), English (0 to 4), experience (yes or no), number of applications (capped at 7, on a log scale) and study status (in progress or interrupted, against completed). All scaled to the same weight. Gender, region and languages other than English stay out of the model and are used only to test the result.
3. **Choose the number of groups.** Tested 2 to 10. At 8: silhouette 0.305 (0.243 on shuffled data), the lowest Davies-Bouldin index of the range (1.17) and the best worst case in stability (agreement index 0.92 on average, 0.71 minimum over 20 resamples). Higher silhouette appears at 9 and 10 (0.317 and 0.335), but those were not stability-tested and give segments under 6%. The choice is a judgment.
4. **Contrast with a second method.** Ward hierarchical clustering with the same 8 groups agrees moderately (agreement index 0.61; mutual information 0.70): the boundaries between segments depend on the method.
5. **Name the segments and test them against what the model never saw.** 30 of 53 occupation types differ across segments (corrected for multiple tests). The strongest links: bilinguals with interpreter or translator (about 20% of the segment against 2.4% overall, 8.4 times) and call-center agent (about 23% against 5.5%, 4.2 times); the mature segment with driver (about 19% against 10.4%, 1.8 times). Percentages are calculated from the reported ratios. Gender (Cramér's V 0.09), region (0.07) and native Spanish (0.03) hardly differ across segments.
6. **Stress-test.** Re-fit with another random seed: agreement 0.99. Without the 201 candidates under 18: 0.99. Without the cap on extreme values: 0.95. Without candidates who left experience blank (7,144 remain): 0.77, so the structure depends on how that gap is treated.

**Result.** Eight segments in four families. The two "no declared experience" segments (11.7% and 8.7%) are the weakest read, because 99% of them left the field blank. The bilingual segment is the most distinct. Segment sizes carry 95% intervals from 1,000 bootstrap resamples (table below; they capture sampling noise with the model held fixed).

| Family | Segment | Candidates (of 10,348) | Defining trait |
|---|---|---|---|
| Experienced core | With experience, studies completed | 2,165 (20.9%; 95% CI 20.1–21.7) | Experience declared in 100%; average age 24.7 |
| Entry talent | Students in progress | 1,611 (15.6%; 14.8–16.3) | 100% studying; 38% left experience blank |
| Experienced core | With experience, studies interrupted | 1,288 (12.4%; 11.8–13.1) | Experience in 100%; studies interrupted in 100% |
| Entry talent | No declared experience, studies interrupted | 1,212 (11.7%; 11.0–12.3) | 99.8% left experience blank; studies interrupted in 100% |
| Experienced core | Mature with experience | 1,187 (11.5%; 10.9–12.1) | Average age 43.9 against 28.0 overall |
| Specialized | Bilingual professionals | 1,095 (10.6%; 10.0–11.2) | English 2.4 of 4; schooling 5.1 of 8 against 3.5 overall |
| Entry talent | No declared experience, studies completed | 896 (8.7%; 8.1–9.2) | 98.8% left experience blank; studies completed |
| Intensive search | High search activity | 894 (8.6%; 8.1–9.2) | 4.7 applications per candidate against 1.2 to 1.4 in the rest |

Baseline: all 10,348 candidates (average age 28.0; English 0.3 of 4; about 1.5 applications each; 69% coded as having experience). Denominator: 10,348 for every percentage.

## 4. Recommendations

1. **Fix the experience field first.** Make it mandatory or add an explicit "no experience" option. Until then, do not use the two "no declared experience" segments (20.4% of candidates) for decisions.
2. **Contact bilingual professionals directly for vacancies that need English.** They are 10.6% of candidates and apply to interpreting, call-center and analyst roles far above average.
3. **Use the experienced core (44.8%) as the default pool for operational and logistics roles.** The mature segment (11.5%) applies mostly to driving, general services and courier work. Use this to plan outreach, not to select by age.
4. **Offer study-compatible schemes to students in progress (15.6%).** They apply to assistant and promoter roles 1.8 times more than average.
5. **Answer high-activity candidates (8.6%) quickly and screen by fit, not volume.** They send 4.7 applications against 1.2 to 1.4 elsewhere, and part of their breadth is mechanical.
6. **Do not use the segments to screen, rank or reject people.** They describe who applies, not who performs. Before any use in selection, validate against hiring results and obtain legal review of personal-data treatment.

## 5. Methodology and constraints

**Method.** K-means with 8 groups (50 starts, fixed seed) on 7 standardized variables, contrasted with Ward hierarchical clustering. The number of groups was chosen with silhouette, Davies-Bouldin, bootstrap stability (20 resamples) and a comparison against shuffled data. PCA is used only to draw the groups (3 axes explain 59% of the variance); assignment uses all 7 variables. The segments are read as profiles, not as natural groups.

**Constraints.**

- Weak structure: silhouette beats shuffled data by only 0.06. Segments overlap.
- Experience left blank in 31% of records (3,204 of 10,349) is coded as "no experience"; it also affects 38% of students, 26% of bilinguals and 16% of high-activity candidates.
- The choice of 8 groups is a judgment; 9 and 10 show higher silhouette and were not stability-tested.
- One month, one job board, no hiring outcomes: the predictive value of the segments is untested.
- Occupation links describe what candidates apply to, not how suited they are.
- Gender is inferred from first name in about 73% of cases and is not used in the model.
- Stability figures measure the whole solution; the per-segment 95% intervals reflect sampling noise only, with the model held fixed.
- An earlier version had two artifact groups (about 2% each) caused by language variables; this version removes them.
- Real data, pseudonymized and aggregated. No names, documents or contact details are published, and no client is named.
