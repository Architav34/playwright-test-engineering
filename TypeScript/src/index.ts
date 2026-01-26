// //ANY
// // let sales = 123_456_789;
// // let course= "TypeScript";
// // let is_published = true;
// // let level;
// // level=1;
// // level="a";

// // function render(document) {
// //   console.log(document);
// // }

// let numbers: number[]=[];
// // numbers[0]=1;
// // numbers[1]='af';
// // numbers[2]="a";]

// FUNCTIONS
function calculateTax(income: number, taxYear=2022): number {
    if (taxYear < 2022) 
        return income * 0.2;
    return income * 0.3;
}

calculateTax(10_000);