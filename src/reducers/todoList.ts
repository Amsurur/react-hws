import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import axios from 'axios'
export const api = "https://to-dos-api.softclub.tj/api/users"
export interface IData {
id:number,
name:string
}

export interface TodoState {
  data: IData[],
  isLoading:boolean
  isDeleting:boolean,
  searchInp :string
}

const initialState: TodoState = {
  data: [],
  isLoading :false,
  isDeleting :false,
  searchInp:""
}


export const getData = createAsyncThunk("todo/getData",async ()=>{
  try {
    const {data} = await axios.get(api)
    return data
  } catch (error) {
    console.error(error);
    
  }
})
export const deleteData = createAsyncThunk("todo/deleteData",async (id,{dispatch})=>{
  try {
 await axios.delete(api+"/"+id)
 dispatch(getData())
  } catch (error) {
    console.error(error);
    
  }
})
export const editData = createAsyncThunk("todo/editData",async (user,{dispatch})=>{
  try {
 await axios.put(api+"/"+user.id,user)
 dispatch(getData())
  } catch (error) {
    console.error(error);
    
  }
})
export const addData = createAsyncThunk("todo/addData",async (user,{dispatch})=>{
  try {
 await axios.post(api,user)
 dispatch(getData())
  } catch (error) {
    console.error(error);
    
  }
})

export const TodoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
setSearch :(state,action)=>{
 state.searchInp = action.payload 
}
  },
  extraReducers:(builder)=>{
    builder.addCase(getData.pending,(state,action)=>{
state.isLoading = true
    })
    .addCase(getData.fulfilled,(state,action)=>{
      state.data = action.payload.data
state.isLoading = false

          })
          .addCase(deleteData.pending,(state,action)=>{
            state.isDeleting = true
      
                }) .addCase(deleteData.fulfilled,(state,action)=>{
                  state.isDeleting = false
            
                      })
  }
})

// Action creators are generated for each case reducer function
export const { setSearch} = TodoSlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectCount = (state: RootState) => state.counter.value

export default TodoSlice.reducer