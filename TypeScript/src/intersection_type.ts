type draggonball={
    drag:()=>void
};

type resizable={
    rezize:()=>void
};
type UIWidget= draggonball & resizable;
let textBox: UIWidget={
    drag:()=>{},
    rezize:()=>{}
};
textBox.drag();
textBox.rezize();