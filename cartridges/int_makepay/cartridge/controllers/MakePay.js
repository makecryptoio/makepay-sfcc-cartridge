'use strict';

var server = require('server');
var BasketMgr = require('dw/order/BasketMgr');
var MakePayHelper = require('*/cartridge/scripts/helpers/makepayHelper');

server.post('CreatePaymentLink', server.middleware.https, function (req, res, next) {
    var basket = BasketMgr.getCurrentBasket();
    if (!basket) {
        res.setStatusCode(400);
        res.json({ error: 'Basket is required.' });
        return next();
    }

    try {
        var paymentLink = MakePayHelper.createPaymentLinkForBasket(basket, {
            returnUrl: req.httpHeaders.get('referer')
        });
        res.json(paymentLink);
    } catch (error) {
        res.setStatusCode(500);
        res.json({ error: error.message });
    }

    return next();
});

module.exports = server.exports();

