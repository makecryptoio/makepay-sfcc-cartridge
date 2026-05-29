# Setup

## 1. Upload Cartridge

Add `int_makepay` to the active code version and site cartridge path after
`app_storefront_base`.

## 2. Configure Service

Create service `makepay.http` in Business Manager:

- Type: HTTP
- URL: `https://www.makecrypto.io`
- User: MakePay key ID
- Password: MakePay key secret

## 3. Add Button Partial

Include `checkout/billing/makepayPayment.isml` in the checkout flow or adapt it
to the local payment-step layout.

## 4. Reconcile Payment

Use MakePay webhooks or back-office reconciliation before fulfillment.

