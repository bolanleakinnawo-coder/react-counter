import React, { useState } from "react";
import { GrAdd } from "react-icons/gr";
import { LuMinus } from "react-icons/lu";
import { GrPowerReset } from "react-icons/gr";

const Counter = () => {
  const [count, setCount] = useState(0);

  const Increment = () => {
    setCount(count + 1);
  };

  const Decrement = () => {
    if (count == 0) {
      setCount(0);
    } else {
      setCount(count - 1);
    }
  };

  const Reset = () => {
    setCount(0);
  };

  return (
    <>
      <div className="container">
        <h1>Counter App</h1>
        <h1 className="count">{count}</h1>

        <div className="buttons">
          <button className="btn-1" onClick={Increment}>
            <GrAdd />
          </button>
          <button className="btn-2" onClick={Reset}>
            <GrPowerReset />
          </button>
          <button className="btn-3" onClick={Decrement}>
            <LuMinus />
          </button>
        </div>
      </div>
    </>
  );
};

export default Counter;
