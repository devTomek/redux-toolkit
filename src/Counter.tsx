import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { getCounter } from "./counterSlice";

const Counter = () => {
	const [counter, setCounter] = useState(0);
	const count = useSelector(getCounter);

	useEffect(() => {
		setCounter(count);
	}, [count]);

	return <h1>{counter}</h1>;
};

export default Counter;
