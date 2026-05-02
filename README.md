# TaskTrade — Server Driven UI (SDUI) Gold Investment App

A scalable React Native SDUI implementation for a Gold Investment Platform.

This project demonstrates:

- Dynamic backend-driven UI rendering
- Feature flag architecture
- Real-time updates
- Scalable component registry
- Production-focused mobile architecture

---

# Tech Stack

- React Native
- TypeScript
- Zustand
- Local JSON Mock Backend
- SDUI Rendering Engine

---

# Features

## SDUI Architecture

- Entire home dashboard rendered dynamically from backend JSON
- Component registry architecture
- Unknown component fallback handling

## Dynamic Components

- Header section
- Gold rate banner
- Investment cards
- Recommended products
- Banner carousel
- Dynamic investment form
- FAQ accordion
- Sticky CTA
- Gold trend chart
- Bottom navigation

## Production Features

- Feature flags
- Real-time gold updates
- Offline fallback strategy
- Analytics hooks
- Loading skeletons
- Error handling

---

# Project Structure

src/

components/ → reusable UI components

sdui/ → renderer + registry

services/ → API + socket simulation

mock/ → backend JSON response

store/ → Zustand global state

utils/ → analytics, caching, feature flags

constants/ → theme + mappings

---

# SDUI Flow

Backend JSON
↓
Renderer
↓
Component Registry
↓
Dynamic UI Component

---

# Feature Flags

Feature flags are fully backend-driven.

Examples:

- show_wallet_section
- show_recommendation_section
- enable_live_gold_rate

This architecture supports:

- A/B testing
- gradual rollouts
- remote experimentation

---

# Real-Time Updates

Gold prices update dynamically using simulated WebSocket architecture.

This mimics production real-time fintech systems.

---

# Unknown Component Handling

Unsupported component types never crash the app.

Fallback rendering:

- logs unknown component
- gracefully skips unsupported UI
- protects rendering pipeline

---

# Offline Strategy

The app includes a simple cache architecture to simulate offline fallback support.

Production implementations could use:

- AsyncStorage
- MMKV
- SQLite

---

# Future Improvements

- Remote backend hosting
- Native Kotlin/Swift modules
- Advanced charts
- Real WebSocket server
- Animated transitions
- API schema validation
- Experiment framework
- Dynamic navigation system

---

# Setup Instructions

## Install dependencies

```bash
npm install
```

## Start Metro

```bash
npx react-native start
```

## Run Android

```bash
npx react-native run-android
```

---

# Architecture Highlights

- Scalable SDUI rendering engine
- Backend-driven component rendering
- Production-safe fallback architecture
- Centralized feature flag system
- Dynamic UI extensibility
