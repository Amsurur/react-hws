import { decrement, decrementByAmount, increment, incrementByAmount } from '@/reducers/todo';
import { deleteTodo, setInput } from '@/reducers/todoList';
import type { RootState } from '@/store/store';
import  { useDispatch, useSelector } from 'react-redux'

const Home = () => {
 const  {data,input,input1,input2,input3}= useSelector((store:RootState)=>store.todoList)
const dispatch = useDispatch()
 

  return (
    <div className='grid grid-cols-2 gap-4 p-5'>


<input value={input} onChange={(e)=>dispatch(setInput({value:e.target.value,type:"input"}))} type="text" />
<input value={input1} onChange={(e)=>dispatch(setInput({value:e.target.value,type:"input1"}))} type="text" />
<input value={input2} onChange={(e)=>dispatch(setInput({value:e.target.value,type:"input2"}))} type="text" />
<input value={input3} onChange={(e)=>dispatch(setInput({value:e.target.value,type:"input3"}))} type="text" />

      <h1>{input}</h1>
{
  data.map((e)=>{
    return <div className='p-5 border rounded-2xl'>
      <h1>{e.name}</h1>
      <button onClick={()=>dispatch(deleteTodo(e.id))}>delete</button>
    </div>
  })
}
    </div>
  )
}

export default Home