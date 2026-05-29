import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('service uses SFCC LocalServiceRegistry and MakePay headers', () => {
  const service = readFileSync('cartridges/int_makepay/cartridge/scripts/services/makepayService.js', 'utf8');
  assert.match(service, /LocalServiceRegistry/);
  assert.match(service, /makepay\.http/);
  assert.match(service, /X-MakeCrypto-Key-Id/);
  assert.match(service, /X-MakeCrypto-Key-Secret/);
});

test('controller exposes payment-link route', () => {
  const controller = readFileSync('cartridges/int_makepay/cartridge/controllers/MakePay.js', 'utf8');
  assert.match(controller, /CreatePaymentLink/);
  assert.match(controller, /BasketMgr\.getCurrentBasket/);
});

test('template and client redirect to MakePay checkout URL', () => {
  const template = readFileSync('cartridges/int_makepay/cartridge/templates/default/checkout/billing/makepayPayment.isml', 'utf8');
  const client = readFileSync('cartridges/int_makepay/cartridge/client/default/js/makepay.js', 'utf8');
  assert.match(template, /data-makepay-create-link/);
  assert.match(client, /window\.location\.href/);
});

