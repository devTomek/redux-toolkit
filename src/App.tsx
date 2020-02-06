import React from "react";
import "./App.css";
import store from "./store";
import { Provider } from "react-redux";
import { increment, decrement } from "./counterSlice";
import Counter from "./Counter";

const App = () => {
	return (
		<Provider store={store}>
			<button onClick={() => store.dispatch(increment())}>Increment</button>
			<button onClick={() => store.dispatch(decrement())}>Decrement</button>
			<Counter />
		</Provider>
	);
};

export default App;
