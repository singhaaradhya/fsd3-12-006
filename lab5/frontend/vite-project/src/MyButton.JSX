import { useState } from "react";
const MyButton = () => {
  const [count, setCount] = useState(0);

function handleClick(){
    setCount(count + 1);
    console.log("Button Clicked:",count);
}    
function Sub1Click(){
    setCount(count -1);
}

return(
    <div>
        <p>Click on the button</p>
        <h2>Button Clicked :{click}</h2>
        <button onClick={handleClick}>Click</button>
    </div>
);
}