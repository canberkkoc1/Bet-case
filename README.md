# Betting Bulletin Case

A React + TypeScript + Webpack application that renders a betting bulletin from a remote JSON service and allows users to create a betslip by selecting odds.

This project was built with a focus on:

- Clean architecture
- Performance optimization for low-end / older mobile devices
- Scalable state management
- Maintainable component structure
- Production-oriented frontend practices

---

# Live Data Source

The bulletin data is fetched from:

https://nesine-case-study.onrender.com/bets

---

# Tech Stack

- React
- TypeScript
- Webpack
- Redux Toolkit
- RTK Query
- CSS

---

# Why Custom React + Webpack?

This case explicitly requested Webpack.  
Instead of using Create React App or Next.js, a custom Webpack setup was created to demonstrate:

- Full bundler control
- Build customization
- Lightweight runtime
- Better understanding of frontend tooling

---

# State Management

Server State → RTK Query

The bulletin data comes from a remote endpoint.

RTK Query is used for:

Data fetching
Caching
Loading states
Error states
Cleaner API layer
Client State → Redux Slice

The betslip selections are local UI state.

Redux slice is used for:

Add / remove selections
Toggle selected odds
Clear betslip
Fast state lookup

# Batslip Logic

Each selection is stored using:

```typescript
eventId - marketId;
```

Example:

```typescript
123 - 456;
```

This allows:

Only one selection per market
Easy replace/remove logic

# Performance Optimization

The case requested support for older mobile devices.

The following optimizations were applied:

## 1- Transform Response Data

Raw API JSON is normalized before rendering.

`API Response → transformResponse → UI-ready model`

## 2- Component Splitting

UI was split into small reusable components:

BulletinPage
EventRow
MarketOdds
OddButton
Betslip
BetslipItem

This reduces unnecessary updates.

## 3- Memoization

React.memo is used for:
EventRow
MarketOdds
OddButton
BetslipItem

Prevents unnecessary rerenders when props do not change.

# Installation

1. Clone the repository
2. Run `npm install`
3. Run `npm run start` to start the development server
4. Build the project with `npm run build` for production
5. Open `http://localhost:3000/` in your browser

# Key Decisions

## Why RTK Query?

Because bulletin data is server state. RTK Query provides built-in caching, loading, and error handling, making it ideal for this use case.

## Why Normalize Data?

Normalizing the API response simplifies data access and manipulation in the UI, improving performance and maintainability.
