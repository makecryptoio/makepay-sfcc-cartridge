'use strict';

var MakePayService = require('*/cartridge/scripts/services/makepayService');

function moneyToAmount(money) {
    return money && money.available ? money.value.toFixed(2) : '0.00';
}

function createPayloadForBasket(basket, options) {
    var total = basket.totalGrossPrice;
    return {
        title: 'SFCC basket ' + basket.UUID,
        amount: moneyToAmount(total),
        currency: total.currencyCode || 'USD',
        returnUrl: options.returnUrl,
        successUrl: options.returnUrl,
        failureUrl: options.returnUrl,
        metadata: {
            source: 'sfcc',
            basketUUID: basket.UUID,
            customerNo: basket.customer && basket.customer.profile ? basket.customer.profile.customerNo : null
        }
    };
}

function normalizePaymentLink(response) {
    var paymentLink = response.paymentLink || response;
    return {
        uid: paymentLink.uid || paymentLink.id || '',
        url: paymentLink.url || paymentLink.checkoutUrl || paymentLink.paymentUrl || '',
        raw: response
    };
}

function createPaymentLinkForBasket(basket, options) {
    var payload = createPayloadForBasket(basket, options || {});
    var result = MakePayService.createPaymentLink(payload);
    if (!result.ok) {
        throw new Error(result.errorMessage || 'MakePay service call failed.');
    }

    return normalizePaymentLink(result.object);
}

module.exports = {
    createPayloadForBasket: createPayloadForBasket,
    createPaymentLinkForBasket: createPaymentLinkForBasket,
    normalizePaymentLink: normalizePaymentLink
};

