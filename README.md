# ExpenseFlow 💰

ExpenseFlow is a modern personal finance dashboard built with React. It
helps users track income and expenses, view financial analytics, manage
budgets, and monitor transactions through a clean dark-themed interface.

## ✨ Features

-   📊 Financial Overview dashboard
-   💰 Income, expenses, and balance calculations
-   ➕ Add income or expense transactions
-   🧾 Recent transaction tracking
-   📈 Expense overview and spending visualization
-   🥧 Payment and category breakdown
-   📊 Detailed Analytics page
-   💳 Payment method analytics
-   🏷️ Category-based spending analysis
-   💵 Monthly budget tracking
-   ⚙️ Settings section
-   🌙 Dark UI with orange, green, and red financial indicators
-   📱 Responsive layout
-   🧠 Smart financial recommendation UI

## 🛠️ Tech Stack

-   React
-   JavaScript (ES6+)
-   Styled Components
-   Lucide React Icons
-   React Router
-   Vite
-   npm
-   Git & GitHub

## 🎨 Design

ExpenseFlow uses a dark financial dashboard theme.

  Purpose        Color
  -------------- -----------
  Background     `#0b0b0d`
  Cards          `#151518`
  Orange         `#ff7a00`
  Green          `#20c98a`
  Red            `#ff5c5c`
  Primary Text   `#f5f5f5`
  Muted Text     `#85858d`

## 📂 Project Structure

``` text
src/
├── components/
│   ├── BalanceCard.jsx
│   ├── BudgetCard.jsx
│   ├── CategoryBreakdown.jsx
│   ├── ExpenseChart.jsx
│   ├── ExpenseForm.jsx
│   ├── ExpenseModal.jsx
│   ├── TransactionTable.jsx
│   ├── hooks/
│   │   └── useExpenses.js
│   └── pages/
│       ├── Overview.jsx
│       ├── Analytics.jsx
│       ├── Budget.jsx
│       ├── Settings.jsx
│       └── Transactions.jsx
├── styles/
│   ├── DashboardStyles.js
│   └── OverviewStyles.js
├── App.jsx
├── main.jsx
└── index.css
```

> The exact folder/file names may vary depending on the current project
> structure.

## 🚀 Getting Started

### 1. Clone the repository

``` bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project

``` bash
cd ExpenseFlow
```

### 3. Install dependencies

``` bash
npm install
```

### 4. Start the development server

``` bash
npm run dev
```

The Vite development server normally runs at:

``` text
http://localhost:5173
```

## 📦 Dependencies

If these packages are not already installed:

``` bash
npm install styled-components lucide-react react-router-dom
```

## 📊 Dashboard Modules

### Overview

-   Current balance
-   Total income
-   Total expenses
-   Expense chart
-   Category breakdown
-   Recent transactions
-   Monthly budget
-   Add Transaction modal

### Analytics

-   Total income
-   Total expenses
-   Net balance
-   Expense rate
-   Income vs expenses comparison
-   Spending summary
-   Top spending category
-   Average expense
-   Spending by category
-   Payment method analysis

### Budget

The Budget section monitors monthly spending against the selected
budget.

### Transactions

The Transactions section is designed for reviewing financial activity in
detail.

### Settings

The Settings section is used for application and user preferences.

## ➕ Adding a Transaction

The Add Transaction modal supports:

-   Transaction title
-   Expense or Income
-   Amount
-   Category
-   Payment method
-   Date

Categories include Shopping, Transportation, Entertainment, Bills &
Utilities, Food, Healthcare, Education, Freelance, and Other.

Payment methods include Credit Card, Bank Account, Cash, and E-Wallet.

## 🧮 Financial Calculations

``` text
Total Income = Sum of all income transactions

Total Expenses = Sum of all expense transactions

Balance = Total Income - Total Expenses

Expense Rate = (Total Expenses / Total Income) × 100
```

## 🧑‍💻 Git Workflow

Check your changes:

``` bash
git status
```

Stage them:

``` bash
git add .
```

Commit:

``` bash
git commit -m "Update ExpenseFlow dashboard"
```

Push:

``` bash
git push
```

For a feature branch:

``` bash
git checkout -b feature/analytics
git add .
git commit -m "Add analytics dashboard"
git push -u origin feature/analytics
```

## 📸 Screenshots

You can add screenshots in:

``` text
screenshots/
├── overview.png
├── analytics.png
├── transactions.png
├── budget.png
└── settings.png
```

Then display one in this README:

``` md
![ExpenseFlow Overview](./screenshots/overview.png)
```

## 🔮 Future Improvements

-   User authentication
-   MongoDB integration
-   Backend REST API
-   Persistent transactions
-   Edit and delete transactions
-   Budget alerts
-   CSV/PDF export
-   Monthly and yearly reports
-   Expense forecasting
-   AI-powered spending insights
-   Recurring transactions
-   Notifications and reminders
-   Cloud deployment

## 📌 Project Status

**Status: 🚧 In Development**

The dashboard UI, transaction flow, financial calculations, analytics,
and dark theme are being developed incrementally.

## 👩‍💻 Author

**Amna Khanum**

Full Stack Developer / AI Student

------------------------------------------------------------------------

⭐ If you find this project useful, consider giving the repository a
star.
