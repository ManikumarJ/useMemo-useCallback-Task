import { useState, useMemo } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [dark, setDark] = useState(false);

  const heavyCalculation = (num) => {
    console.log(" calculation running...");
    for (let i = 0; i < 1000000; i++) { }
    return num * 2;
  };

  const calculatedValue = useMemo(() => {
    return heavyCalculation(count);
  }, [count]);

  return (
    <div className={dark ? "bg-black text-white" : "bg-white text-black" }>
      <h1 className="text-xl font-bold mb-4">useMemo Example</h1>

      <button onClick={() => setDark(!dark)} className="border px-4 py-2 mb-4" >
        Toggle Theme
      </button>
 
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)} className="border p-2 m-4">
        Increase Count
      </button>

    
    </div>
  );
}

export default Counter;
