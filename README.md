# SpendWise Budget Dashboard

SpendWise is a responsive personal budget dashboard. Its Week 6 JavaScript foundation asks for a monthly budget and total expenses, calculates the remaining balance, and prints clearly labeled results in the browser console. The dashboard cards remain sample content; the prompt calculation is a separate learning exercise and does not yet update the cards.

## Project files

- `index.html` provides the sidebar navigation, dashboard header, monthly summary, six category cards, and recent transactions table.
- `style.css` defines the theme variables, typography, grid and flex layouts, responsive single-column layout, dark theme variables, and card interactions.
- `script.js` collects numeric budget and expense input, validates it, calculates the balance, and logs the result.

## Dashboard sections

- **Sidebar:** SpendWise identity and navigation links to the overview, categories, and transactions sections.
- **Header:** A dashboard greeting, month label, and static Add Expense button.
- **Monthly summary:** Planned budget, spending to date, and remaining amount.
- **Category cards:** Food, Transport, Rent, Entertainment, Savings, and Utilities, each with sample amounts and a visual budget progress bar.
- **Recent transactions:** A short static table to keep the expense-tracking context visible.

## Layout and accessibility

- CSS Grid creates the overall sidebar/content shell and the summary and category card grids.
- Flexbox arranges sidebar links, header content, and the content inside cards.
- At widths below 768px, the page and card grids use a single-column layout.
- Category cards can receive keyboard focus and use a 200ms hover/focus transition.
- `:root` custom properties define the light palette. The dark-mode media query overrides only those variables.

## Run the page

Keep all four project files together and open `index.html` in a browser. JavaScript prompts ask for a monthly budget and total expenses. Open the browser Developer Tools and select **Console** to see the labeled calculation. Google Fonts load from the internet; fallback fonts are included.

## JavaScript concepts used

- **Variables and data types:** `monthlyBudget` and `totalExpenses` store user-entered numbers; the currency label is a string, and canceled or invalid inputs are handled explicitly.
- **User input:** `prompt()` collects the monthly budget and total expenses. Input is converted to numbers and checked to ensure it is finite and non-negative.
- **Calculations:** the remaining balance is calculated by subtracting expenses from the budget. A negative balance means spending exceeded the budget.
- **Functions:** `getAmountFromPrompt()` handles input and validation, `calculateBalance()` performs the subtraction, and `displayBudgetResults()` prints formatted, labeled results.
- **Console output:** the monthly budget, total expenses, and remaining balance are logged with the `KSh` currency label.
