import { useState } from "react";

function App() {

    const [count, setCount] = useState(1500);

    function handleClick(){
      setCount(prev => prev + 1);
      setCount(prev => prev + 1);
      setCount(prev => prev + 1);
      setCount(prev => prev + 1);
    }

    return (
        <>
            <button onClick={handleClick}>Increase</button>
            <button onClick={() => setCount(count - 5)}>Decrease</button>
            <button onClick={() => setCount(0)}>Reset</button>
            <button onClick={() => setCount(count * 2)}>Double</button>
            <h1>{count}</h1>
        </>
    );
}

export default App;