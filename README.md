# Atelier Home

An English-language home furnishings storefront for Ruzhou Dianchen Trading Co., Ltd, built with React and Vite.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Store administration preview

Use the **Store admin** link in the footer.

- Username: `admin`
- Password: `RuzhouHome2026!`

This is a front-end preview login only. It is not a secure production admin system and does not save catalog changes or customer orders. Change this before any public deployment and connect a server-side authentication and order-management service.

## Payments

The checkout presents PayPal, Visa and credit/debit card options, but live payment processing is not connected. Configure a verified PayPal merchant integration and a card processor such as Stripe on a secure backend before accepting orders. Never put private API keys in frontend code. Checkout currently displays a preview notice when submitted.

## Business details to complete

The site uses the supplied company name, address, email and phone number. The business registration number was not supplied and is explicitly marked as unavailable in the footer; add the verified registration number before publishing if it is required for the relevant jurisdiction. Review shipping, tax, returns, privacy and terms against the actual operating and delivery regions before launch.

## Catalog and imagery

The storefront contains five categories with ten listed products each, priced between $29 and $499. Each product has its own AI-generated, unbranded studio product image in `public/products/` in WebP format. Hero and brand-story artwork are also AI-generated. The catalog images are illustrative renders; verify that each image accurately represents the actual item and specifications before commercial launch. Catalog prices are comparable-market estimates, not supplier quotes.

## Git upload rules

`.gitignore` excludes dependencies, generated builds, local npm cache, environment files, logs and tool output. Keep merchant secrets in environment variables and do not commit them.
