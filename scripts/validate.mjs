import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const requiredFiles = [
  'README.md',
  'package.json',
  'cartridges/int_makepay/cartridge/controllers/MakePay.js',
  'cartridges/int_makepay/cartridge/scripts/helpers/makepayHelper.js',
  'cartridges/int_makepay/cartridge/scripts/services/makepayService.js',
  'cartridges/int_makepay/cartridge/client/default/js/makepay.js',
  'cartridges/int_makepay/cartridge/templates/default/checkout/billing/makepayPayment.isml',
  'test/cartridge.test.js',
  'docs/SETUP.md',
  'docs/ROADMAP.md',
  'docs/REPOSITORY_PROTECTION.md',
  'SECURITY.md',
  'CONTRIBUTING.md',
  'LICENSE',
  '.github/workflows/validate.yml',
  '.github/dependabot.yml',
];

const forbidden = [
  new RegExp('Jo' + 'zef', 'i'),
  new RegExp('orange' + 'btc', 'i'),
  new RegExp('vcp' + '_[A-Za-z0-9]+'),
  new RegExp('sbp' + '_[A-Za-z0-9]+'),
  new RegExp('Payments' + '2025'),
];

function fail(message) {
  console.error(`validate: ${message}`);
  process.exitCode = 1;
}

function walk(dir) {
  const entries = [];
  for (const name of readdirSync(dir)) {
    if (['.git', 'node_modules'].includes(name)) continue;
    const path = join(dir, name);
    const stat = statSync(path);
    if (stat.isDirectory()) entries.push(...walk(path));
    else entries.push(path);
  }
  return entries;
}

for (const file of requiredFiles) {
  if (!existsSync(join(root, file))) fail(`missing ${file}`);
}

const service = readFileSync(join(root, 'cartridges/int_makepay/cartridge/scripts/services/makepayService.js'), 'utf8');
for (const expected of ['LocalServiceRegistry', 'makepay.http', 'X-MakeCrypto-Key-Id', '/api/partner/v1/makepay/payment-links']) {
  if (!service.includes(expected)) fail(`makepayService.js missing ${expected}`);
}

const controller = readFileSync(join(root, 'cartridges/int_makepay/cartridge/controllers/MakePay.js'), 'utf8');
for (const expected of ['CreatePaymentLink', 'BasketMgr.getCurrentBasket', 'createPaymentLinkForBasket']) {
  if (!controller.includes(expected)) fail(`MakePay.js missing ${expected}`);
}

for (const path of walk(root)) {
  const rel = relative(root, path);
  const content = readFileSync(path, 'utf8');
  for (const pattern of forbidden) {
    if (pattern.test(content)) fail(`${rel} contains forbidden pattern ${pattern}`);
  }
}

if (process.exitCode) process.exit();
console.log('validate: SFCC cartridge metadata and safety checks passed');
