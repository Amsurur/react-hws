import  counterSlice  from '@/reducers/todo'
import  TodoSlice  from '@/reducers/todoList'
import { configureStore } from '@reduxjs/toolkit'

export const store = configureStore({
  reducer: {
    todo:counterSlice,
    todoList:TodoSlice
  }
})


// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store