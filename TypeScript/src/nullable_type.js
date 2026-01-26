"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function greet(name) {
    if (name)
        console.log(name.toUpperCase());
    else
        console.log("Hola!");
}
greet(null); // Error: Argument of type 'null' is not assignable to parameter of type 'string'.
//# sourceMappingURL=nullable_type.js.map