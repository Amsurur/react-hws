import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
export interface IData {
id:number,
name:string
}

export interface TodoState {
  data: IData[],
  input:string,
  input1:string,
  input2:string,
  input3:string,
}

const initialState: TodoState = {
  data: [
    {
        id:1,
        name:"Muhammad"
    },
    {
        id:2,
        name:"Ahmad"
    },
  ],
  input:"",
  input1:"",
  input2:"",
  input3:"",
}

export const TodoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    setInput:(state,{payload})=>{
        state[payload.type] = payload.value
    },
 deleteTodo:(state,{payload})=>{
state.data = state.data.filter((e)=>e.id !=payload)
 },
 addTodo:(state,{payload})=>{
    state.data = [...state.data,payload]
},
editTodo:(state,{payload})=>{
    state.data = state.data.map((e)=>e.id==payload.id?payload:e)
}
  }
})

// Action creators are generated for each case reducer function
export const {deleteTodo,addTodo,setInput } = TodoSlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectCount = (state: RootState) => state.counter.value

export default TodoSlice.reducer