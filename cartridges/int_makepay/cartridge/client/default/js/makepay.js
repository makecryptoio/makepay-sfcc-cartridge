'use strict';

document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-makepay-create-link]');
    if (!button) {
        return;
    }

    event.preventDefault();
    button.disabled = true;

    fetch(button.getAttribute('data-makepay-create-link'), {
        method: 'POST',
        headers: { 'content-type': 'application/json' }
    })
        .then(function (response) {
            return response.json().then(function (body) {
                if (!response.ok) {
                    throw new Error(body.error || 'MakePay checkout failed.');
                }
                return body;
            });
        })
        .then(function (paymentLink) {
            window.location.href = paymentLink.url;
        })
        .catch(function (error) {
            button.disabled = false;
            window.console.error(error);
        });
});

