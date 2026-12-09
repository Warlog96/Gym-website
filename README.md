# Vyankateshwara Gym

A Next.js App Router site for Vyankateshwara Strength & Conditioning. It includes an A4 rate sheet, a filterable photo gallery, and membership, training and visit enquiries.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Run `npm run build` followed by `npm start` to serve the production build locally.

## Update gym information

Edit [lib/gym.ts](lib/gym.ts) to update contact details, Maps and WhatsApp links, hours, photography, facilities, trainers, programs, gallery, offers and pricing. Store approved photos in `public/photos` and use local paths such as `/photos/floor.jpg`. Add only verified facilities and qualified trainer profiles. Publish member photos and quotes after receiving consent.

- Replace the sample prices and set `samplePrices` to `false` when all rates are confirmed. Monthly equivalents are calculated from total fees and rounded to the nearest rupee.
- Set each plan’s benefit values in the order given by `benefitNames`. Use `null` for a benefit that is still awaiting confirmation.
- Supply a WhatsApp number with country code. Membership links automatically include the plan name and the enquiry form preserves the selection.
- Add approved policy details, rates and real business information before publishing. Review the Privacy Policy and Terms pages against your enquiry processing and membership policies.

## Configure enquiries and deploy

Deploy as a Node.js Next.js application on a compatible host. Set the environment variables from [.env.example](.env.example) before building, and keep the tokens server-side.

1. Set `SITE_URL` to the canonical public HTTPS origin. The site uses it for request verification, social image URLs, sitemap and search indexing.
2. Configure an HTTPS webhook that checks the bearer token and durably records or delivers the enquiry. It should send a 2xx response only after it accepts the enquiry.
3. Configure an Upstash Redis REST connection. The endpoint limits each protected client identifier to five validated submissions within ten minutes.
4. Set `CLIENT_IP_HEADER` to a header overwritten by your trusted hosting proxy. Configure the deployment so a visitor cannot supply or spoof the header through a direct path.
5. Run `npm ci` and `npm run build`, then serve with `npm start` or your host’s Next.js runtime. Submit a test enquiry and verify receipt at the destination.

The form stays disabled until its environment variables are configured. The enquiry endpoint returns success only after the webhook responds successfully. The site includes no payment or account registration.

## Photography

The included reference photos come from [Unsplash](https://unsplash.com/license). They illustrate gym training and equipment. Replace them with approved Vyankateshwara photos when available.

| Local image | Source |
| --- | --- |
| hero.jpg and hero-campaign.webp | [Original](https://images.unsplash.com/photo-1534368420009-621bfab424a8) |
| floor.jpg | [Original](https://images.unsplash.com/photo-1534438327276-14e5300c3a48) |
| strength.jpg | [Original](https://images.unsplash.com/photo-1517836357463-d25dfeac3438) |
| fitness.jpg | [Original](https://images.unsplash.com/photo-1540497077202-7c8a3999166f) |
| muscle.jpg | [Original](https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b) |
| functional.jpg | [Original](https://images.unsplash.com/photo-1518611012118-696072aa579a) |
| personal.jpg | [Original](https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b) |
| cardio.jpg | [Original](https://images.unsplash.com/photo-1538805060514-97d9cc17730c) |
# Gym-website
