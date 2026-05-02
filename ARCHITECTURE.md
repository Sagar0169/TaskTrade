# SDUI Architecture Overview

## Core Principle

The application uses a Server Driven UI architecture where backend JSON fully controls:

- UI structure
- component order
- feature visibility
- content rendering

Frontend acts as a rendering engine.

---

# Rendering Pipeline

Backend JSON
↓
API Layer
↓
Renderer
↓
Component Registry
↓
Dynamic Component

---

# Component Registry

The registry maps backend component types to frontend React Native components.

Example:

```ts
{
  header: Header,
  gold_rate_banner: GoldRateBanner,
}
```

This architecture allows:

- dynamic extensibility
- safer rendering
- isolated components
- scalable UI systems

---

# Feature Flags

Feature flags are backend-controlled.

Benefits:

- remote feature rollout
- experimentation
- A/B testing
- gradual deployments

---

# Unknown Component Strategy

Unknown component types:

- never crash the app
- render graceful fallback UI
- preserve rendering pipeline stability

This protects production systems against backend mismatches.

---

# Real-Time Architecture

Gold prices update using simulated WebSocket architecture.

Production implementation could use:

- WebSockets
- Firebase Realtime Database
- MQTT
- SSE

---

# Offline Fallback

The app includes cache fallback architecture.

Production implementations may use:

- MMKV
- SQLite
- AsyncStorage

---

# Analytics Strategy

Analytics hooks are centralized to support:

- banner click tracking
- experiment tracking
- CTA interactions
- user journey analysis

---

# Native Module Strategy

Potential native modules:

- Kotlin module for encrypted storage
- Swift module for biometric auth
- native chart rendering
- background sync optimization

---

# Scalability Considerations

The architecture supports:

- new components without app redesign
- remote configuration
- experiment systems
- backend-driven onboarding
- personalized dashboards
