import React from "react";
import { useSelector } from "react-redux";
import { UseSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "../redux/counterSlice";

const Count = () => {
  const c = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <div className="count">
      <h1>Count :{c} </h1>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(reset())}>reset</button>
    </div>
  );
};
export default Count;
