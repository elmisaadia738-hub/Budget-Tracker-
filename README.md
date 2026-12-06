# SpendWise Budget Dashboard

SpendWise is the next static stage of the personal budget tracker. It rebuilds the page as a responsive dashboard shell using CSS Grid and Flexbox. The dashboard uses realistic sample amounts and has no working expense-entry functionality yet.

## Project files

- `index.html` provides the sidebar navigation, dashboard header, monthly summary, six category cards, and recent transactions table.
- `style.css` defines the theme variables, typography, grid and flex layouts, responsive single-column layout, dark theme variables, and card interactions.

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

Keep `index.html` and `style.css` together, then open `index.html` in a browser. Google Fonts load from the internet; fallback fonts are included. All displayed financial amounts and controls are static examples.
