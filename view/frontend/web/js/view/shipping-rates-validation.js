define([
    'uiComponent',
    'Magento_Checkout/js/model/shipping-rates-validation-rules'
], function (Component, rulesRegistry) {
    'use strict';

    var rules = {
        getRules: function () {
            return {
                country_id: {required: true},
                postcode: {required: true}
            };
        }
    };

    rulesRegistry.registerRules('gento_shipping_carrier_location', rules);
    rulesRegistry.registerRules('gento_shipping_carrier_pickup', rules);

    return Component;
});
