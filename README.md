# VPN SaaS Platform Showcase

Public-safe showcase of a full VPN SaaS platform with user cabinet, admin panel, BFF API, subscription API, Telegram support bots, and VPN panel integrations.

## Highlights

- User cabinet for subscription status, devices, traffic, and account flows.
- Admin panel for users, servers, subscriptions, support, and operational tooling.
- BFF API that shields frontend clients from internal service boundaries.
- Subscription API for VPN links, device limits, traffic accounting, and maintenance jobs.
- Telegram support ecosystem for users and moderators.

## Tech Stack

- Next.js, React, TypeScript, Tailwind CSS.
- NestJS, Express, MySQL, Prisma.
- Telegram Bot API, internal API keys, email auth.
- VPN panel integration layer in the private codebase.

## Repository Contents

- `docs/architecture.md` - high-level system boundaries.
- `examples/subscription-policy/subscriptionPolicy.ts` - safe subscription policy example.

## Confidentiality Notice

The production implementation is private. This showcase excludes panel credentials, server inventory, real subscription link generation, internal API keys, billing logic, and deployment configuration.
