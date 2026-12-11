# Clerk 🤝 ChatPRD - Clerk UI proof-of-concept

An improved UI for the ChatPRD dashboard, built with [Clerk's new components](https://clerk.com/ui), which are in preview right now (`@clerk/nextjs/preview`). It covers the account, team and API keys pages, themed to match ChatPRD.

**Live:** https://chatprd-prototype.clerkstage.dev (sign in to look around)

## What's in it

| Page | Built with | Code |
| --- | --- | --- |
| [Settings › Account](https://chatprd-prototype.clerkstage.dev/settings/account) | `UserProfileProfilePanel` | [Link](https://github.com/clerk/chatprd-prototype/blob/efeb0c790890465e07077d21940767281c9f9577/src/app/%28app%29/settings/account/page.tsx#L5-L9) |
| [Settings › Security](https://chatprd-prototype.clerkstage.dev/settings/security) | `UserProfileSecurityPanel` | [Link](https://github.com/clerk/chatprd-prototype/blob/efeb0c790890465e07077d21940767281c9f9577/src/app/%28app%29/settings/security/page.tsx#L5-L9) |
| Settings › Team › [General](https://chatprd-prototype.clerkstage.dev/settings/team) / [Members](https://chatprd-prototype.clerkstage.dev/settings/team/members) | `OrganizationProfileGeneralPanel`, `OrganizationProfileMembersPanel` (`CreateOrganization` when no org is active) | [Link](https://github.com/clerk/chatprd-prototype/blob/efeb0c790890465e07077d21940767281c9f9577/src/app/%28app%29/settings/team/page.tsx#L8-L24) / [Link](https://github.com/clerk/chatprd-prototype/blob/efeb0c790890465e07077d21940767281c9f9577/src/app/%28app%29/settings/team/members/page.tsx#L13-L17) |
| [Settings › API Keys](https://chatprd-prototype.clerkstage.dev/settings/api-keys) | `UserProfileAPIKeysPanel`, shown on the Pro plan; upsell on Free | [Link](https://github.com/clerk/chatprd-prototype/blob/efeb0c790890465e07077d21940767281c9f9577/src/app/%28app%29/settings/api-keys/page.tsx#L11-L14) |
| [Settings › Billing](https://chatprd-prototype.clerkstage.dev/settings/billing) | Mock Free / Pro plans to toggle API key access | — |
| Sidebar | `Switcher` | [Link](https://github.com/clerk/chatprd-prototype/blob/efeb0c790890465e07077d21940767281c9f9577/src/app/%28app%29/app-sidebar.tsx#L114-L116) |
| Profile, Chats, Docs, Projects, Products, etc. | ChatPRD-style headers and empty states (placeholders) | — |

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
