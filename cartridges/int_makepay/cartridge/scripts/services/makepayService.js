'use strict';

var LocalServiceRegistry = require('dw/svc/LocalServiceRegistry');

var makepayService = LocalServiceRegistry.createService('makepay.http', {
    createRequest: function (svc, payload) {
        var credential = svc.configuration.credential;
        svc.setRequestMethod('POST');
        svc.setURL(credential.URL.replace(/\/+$/, '') + '/api/partner/v1/makepay/payment-links');
        svc.addHeader('accept', 'application/json');
        svc.addHeader('content-type', 'application/json');
        svc.addHeader('X-MakeCrypto-Key-Id', credential.user);
        svc.addHeader('X-MakeCrypto-Key-Secret', credential.password);

        return JSON.stringify({
            status: 'active',
            sendPaymentRequestEmail: false,
            payload: payload
        });
    },
    parseResponse: function (svc, response) {
        return JSON.parse(response.text);
    },
    filterLogMessage: function (message) {
        return message.replace(/X-MakeCrypto-Key-Secret[^\\n]*/g, 'X-MakeCrypto-Key-Secret: [redacted]');
    }
});

function createPaymentLink(payload) {
    return makepayService.call(payload);
}

module.exports = {
    createPaymentLink: createPaymentLink
};

