# Architecture

```text
User Cabinet -> BFF API -> Subscription API -> VPN Panel Adapter
      |            |              |
      v            v              v
 Telegram Bot   Admin Panel      MySQL
      |
      v
 Support Ticket Engine
```

## Design Notes

- Frontend applications call the BFF instead of coupling directly to internal services.
- Subscription state is centralized and exposed through stable API contracts.
- Panel-specific operations are hidden behind adapters.
- Support tickets can be handled from both the admin UI and Telegram moderator bot.
- Background jobs handle traffic synchronization, cleanup, and repair operations.

## Public-Safe Simplification

This showcase does not include VPN server configs, panel cookies, real subscription link generation, billing rules, user data, or deployment scripts.
