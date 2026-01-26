"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function kgtolbs(weight) {
    // Narrowing
    if (typeof weight === 'number') {
        return weight * 2.2;
    }
    else {
        return parseFloat(weight) * 2.2;
    }
}
kgtolbs(10);
kgtolbs('10kg');
//# sourceMappingURL=uniontypes.js.map