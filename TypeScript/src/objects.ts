type Employee={
    readonly id: number,  // TYPE ALIAS 
    name: string,
    retire:(date: Date)=> void
}

let employee: Employee={
    id: 1,
    name: "Harsh",
    retire: (date: Date)=>{
        console.log(employee.name, date);
    }
};
// employee.id=2;
