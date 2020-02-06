import { createSlice } from "@reduxjs/toolkit";

interface ICounterState {
	counter: number;
}

const counterSlice = createSlice({
	name: "counter",
	initialState: 0,
	reducers: {
		increment: state => state + 1,
		decrement: state => state - 1
	}
});

export const getCounter = (state: ICounterState) => state.counter;

export const { increment, decrement } = counterSlice.actions;

const counterReducer = counterSlice.reducer;

export default counterReducer;
