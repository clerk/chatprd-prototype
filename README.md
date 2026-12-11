# ChatPRD prototype

A throwaway prototype of ChatPRD's settings area rebuilt on Clerk's clerk-ui v2 preview components (`@clerk/nextjs/preview`, aka Mosaic). It shows how the account, team and API keys pages could look and work if ChatPRD adopted them, themed to match ChatPRD.

**Live:** https://chatprd-prototype.clerkstage.dev (sign in to look around)

## What's in it

| Page | Built with |
| --- | --- |
| [Settings › Account](https://chatprd-prototype.clerkstage.dev/settings/account) | `UserProfileProfilePanel` |
| [Settings › Security](https://chatprd-prototype.clerkstage.dev/settings/security) | `UserProfileSecurityPanel` |
| Settings › Team › [General](https://chatprd-prototype.clerkstage.dev/settings/team) / [Members](https://chatprd-prototype.clerkstage.dev/settings/team/members) | `OrganizationProfileGeneralPanel`, `OrganizationProfileMembersPanel` (`CreateOrganization` when no org is active) |
| [Settings › API Keys](https://chatprd-prototype.clerkstage.dev/settings/api-keys) | `UserProfileAPIKeysPanel`, shown on the Pro plan; upsell on Free |
| [Settings › Billing](https://chatprd-prototype.clerkstage.dev/settings/billing) | Mock Free / Pro plans to toggle API key access |
| Sidebar | `Switcher` |
| Profile, Chats, Docs, Projects, Products, etc. | ChatPRD-style headers and empty states (placeholders) |

The plan is a mock: upgrading or downgrading on the Billing page sets a `plan` cookie (`src/lib/billing.ts`). There's no real billing.

## Run it

1. Create a Clerk development instance with Organizations and API keys enabled.
2. Add its keys to `.env.local`:

   ```bash
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
   CLERK_SECRET_KEY=sk_test_...
   ```

3. Install and start:

   ```bash
   pnpm install
   pnpm dev
   ```

Open http://localhost:3000 and sign in. Every route is protected and `/` redirects to `/settings/profile`.

`@clerk/nextjs` is pinned to a snapshot build that ships the preview components.

## Layout

```
src/
  proxy.ts                 Clerk middleware (protects every route)
  app/layout.tsx           ClerkProvider + UIProvider (profile URLs)
  app/globals.css          Tailwind + --cl-* tokens mapping Clerk UI to ChatPRD's theme
  app/(app)/               Sidebar shell, drive/products placeholders
  app/(app)/settings/      Settings tabs and pages (account, security, team, api-keys, billing)
  components/ui/           shadcn/ui primitives
  lib/billing.ts           Mock plan (cookie)
```
