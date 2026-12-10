# SpendWise Budget Dashboard

## Project description
SpendWise is a responsive personal budget dashboard for viewing a monthly budget, spending summaries, category budgets, and recent transactions. The dashboard uses sample information. Its JavaScript foundation demonstrates collecting a monthly budget and expenses, calculating the remaining balance, and logging labeled results in the browser console.

## Technologies used
- HTML5
- CSS3 (Grid, Flexbox, custom properties, responsive and dark-theme styles)
- JavaScript
- Google Fonts

## Project files
- `index.html` contains the dashboard structure, navigation, summary cards, six category cards, and recent transactions table.
- `style.css` provides the theme, typography, responsive layouts, and card interactions.
- `script.js` collects and validates budget inputs, calculates the remaining balance, and logs results.

## GitHub repository
[SpendWise on GitHub](https://github.com/elmisaadia738-hub/Budget-Tracker-) (public, `main` branch)

## Live Netlify website
https://spendwise-budget-tracker-5fyh.netlify.app/

## Deployment process
The public GitHub repository was imported into Netlify as a static site. Netlify detected that no build command is needed and publishes the repository root. The site uses the custom subdomain `spendwise-budget-tracker-5fyh.netlify.app`.

## Deployment test
The visible dashboard footer was changed to “Deployment update verified” and committed to `main` as `Add visible deployment verification update`. Netlify Activity showed that commit as **Live** and **Published**, confirming automatic deployment from GitHub.

## Challenges encountered
The preferred Netlify site name, `spendwise-budget-tracker`, was already in use, so the available generated name `spendwise-budget-tracker-5fyh` was selected.

## Lessons learned
A static website can be deployed without a build step. Linking Netlify to a GitHub repository sets up automatic publishing, and a visible change plus the deployment activity timeline confirms that later commits are live.
