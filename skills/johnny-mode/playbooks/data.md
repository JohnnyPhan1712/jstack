# Data

1. Write the question, and the decision that depends on it.
2. Look at the data before calculating: where it came from, its size, dates, missing values, duplicates, and what one row means.
3. Keep the original untouched. Do the cleaning in a script that can run again, and list what it removed.
4. Answer with the simplest method that works. For a model, compare it with a simple baseline, on data it has not seen.
5. Doubt the result. Check the total another way, look at a few rows by hand, and ask what else could explain it.
6. For a spreadsheet follow [Document](document.md), using **xlsx** only for unmet needs. For a chart, say in its title what it shows.

**Done when** the answer comes with its numbers, how sure you are, and what the data cannot say.


## Iterative optimization

Only iterate for a named metric with a baseline, workload, constraints, budget, noise estimate and stop rule. Reserve an independent validation set. Change one factor per round and log the candidate, raw results, variability and decision. Reject any correctness regression even if faster. Stop at target, budget or improvements within noise. Validate the winner once on held-out data. Keep the last valid baseline on failure.
