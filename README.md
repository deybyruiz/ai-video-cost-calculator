# AI video cost calculator

Compare generation costs after retries and fixed expenses. Edit the fictional rates below.


## Run locally

Download the repository, extract it and open `index.html` in a modern browser. No package installation, API key or server is required. The source is a single HTML file with embedded CSS and JavaScript.

## Workflow

Enter the target number of clips, total budget and one row per provider. Include fixed costs for the same period. Adjust the average attempts to reflect your actual production history.

## Worked example

For 30 clips, Studio A costs $36, Studio B costs $33 and Studio C costs $27. Studio C saves 25% compared with A. For the budget example, enter $100, $0.60 per attempt, 2 attempts per clip and $25 fixed costs. Capacity is 62 clips.

## Assumptions and limits

Attempts are rounded up across the batch. Total cost equals rounded attempts times price plus fixed costs. Capacity counts whole clips within budget. The model excludes included credits, generation caps and taxes. Displayed totals are rounded to cents.

## Data handling

Edits live in the current tab. Export a CSV before reloading. The export is a snapshot, with no import function. Use fictional data in public examples. The page sends no automatic network requests.

## Run checks

With Node.js 22 or later, run `node test.cjs` in this folder. Tests exercise the calculation code embedded in the HTML.

Built by Deyby Ruiz with AI assistance · Ruiz AI Research
