"use strict";
// //ANY
// // let sales = 123_456_789;
// // let course= "TypeScript";
// // let is_published = true;
// // let level;
// // level=1;
// // level="a";
Object.defineProperty(exports, "__esModule", { value: true });
// // function render(document) {
// //   console.log(document);
// // }
// let numbers: number[]=[];
// // numbers[0]=1;
// // numbers[1]='af';
// // numbers[2]="a";]
// FUNCTIONS
function calculateTax(income, taxYear = 2022) {
    if (taxYear < 2022)
        return income * 0.2;
    return income * 0.3;
}
calculateTax(10_000);
//# sourceMappingURL=index.js.map