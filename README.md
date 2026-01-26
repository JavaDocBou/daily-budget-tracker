# Daily Budget Tracker

A modern personal finance tool to track monthly expenses and calculate daily spending budgets.

## Features

- 💰 Set monthly salary
- 📊 Track expenses by category with visual icons
- 📅 Calculate daily spending budget based on remaining days
- 💡 Smart spending hints to avoid financial strain
- 🎨 Modern, responsive UI with TailwindCSS
- 💾 LocalStorage persistence (no backend needed)

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **TailwindCSS** - Styling
- **Lucide React** - Icon library

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

## Usage

1. Enter your monthly salary
2. Add expenses with category, amount, date, and description
3. View real-time balance and daily spending recommendations
4. Delete expenses as needed

## Categories

- Groceries 🛒
- Restaurants 🍽️
- Housing 🏠
- Transportation 🚗
- Healthcare ❤️
- Internet 📡
- Phone 📱
- Utilities ⚡
- Entertainment 🎬
- Sports ⚾
- Coffee ☕
- Shopping 🛍️

## Data Storage

All data stored locally in browser (localStorage). No server required.

## Future Enhancements

- Monthly reports & charts
- Budget categories with limits
- Export data to CSV
- Dark mode
- Multi-currency support
