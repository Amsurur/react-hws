import { deleteData, getData, setSearch } from '@/reducers/todoList'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Home = () => {
  const {data,isLoading,isDeleting,searchInp} = useSelector((store)=>store.todoList)
  const dispatch = useDispatch()
  
  
  
  useEffect(()=>{
dispatch(getData())
  },[])
if(isLoading){
  return <h1>.......LOADING.......</h1>
}

  return (
    <div>
      <input value={searchInp} onChange={(e)=>dispatch(setSearch(e.target.value))} type="text" />
<button>{isDeleting?"deleting......":"nothing happen"}</button>
      {
        data.filter((e)=>e.name.toLowerCase().includes(searchInp.trim().toLowerCase())).map((e)=>{
          return <div>
            <h1>{e.name}</h1>
            <button onClick={()=>dispatch(deleteData(e.id))}>delete</button>
          </div>
        })
      }
    </div>
  )
}

export default Home