# Kuro Cadence

The company site. Next.js 16, static export, React 19. The pages post a brief to KungOS (`POST /api/v1/eshop/storefront/site/code`, then `.../site/request`, site `cadence`).

A brief is a system, a supplier, a distributor, a brand partner, or a marketing agency. KungOS files it as a service request on the Hyderabad floor (`KURO0001_001`) after the email code checks out.

The look is a hardware manifesto with a scanned system: poster type from Manifesto, the night scan and corner ticks from Vantage. Legal registration lines are not on the page.

## Preview

```bash
npm install
npm run dev
```

Open http://127.0.0.1:4174/

`NEXT_PUBLIC_KC_API_URL` overrides the API. It defaults to `https://os.kurocadence.com`.

The code email sends only when `SES_CADENCE_FROM_EMAIL` is a verified SES identity. It does not use the café sender or the RenderEdge sender.

## Build

```bash
npm run build
```

Netlify publishes `out/`.
