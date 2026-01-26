"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getCustomer(id) {
    return id === 0 ? null : { birthday: new Date() };
}
let customer = getCustomer(1);
// Optional property access operator
console.log(customer?.birthday);
//# sourceMappingURL=optchaining.js.map