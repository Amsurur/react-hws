import axios from 'axios'
import React, { useEffect, useState } from 'react'
const productApi = "https://test-swagger-2ph6.onrender.com/products"
const catalogApi = "https://test-swagger-2ph6.onrender.com/catalogs"
const Todos = () => {
const [data,setData] = useState([])
const [catalog,setCatalog] = useState([])
const [catalogId,setCatalogId] = useState(catalog[0]?.id)
const [dataTotalPage,setDataTotalPage] = useState(5)
const [dataLimit,setDataLimit] = useState(5)
const [dataPage,setDataPage] = useState(1)
const [search,setSearch ] = useState("")

  async function GetProducts() {
    try {
      const {data} = await axios.get(productApi+`?page=${dataPage}&limit=${dataLimit}&search=${search}&catalogId=${catalogId}`, {
        headers:{
          Authorization:"Bearer " + localStorage.getItem("access_token")
        }
      })
      setData(data.data)
      setDataTotalPage(data.totalPages)
      if(dataPage>data.totalPages){
        setDataPage(data.totalPages)
      }
    } catch (error) {
      console.error(error);
      
    }
  }
  async function GetCatalog() {
    try {
      const {data} = await axios.get(catalogApi)
      setCatalog(data)
    } catch (error) {
      console.error(error);
      
    }
  }

console.log(Array(dataTotalPage));

  useEffect(()=>{
GetProducts()
  },[dataPage,dataLimit,search,catalogId])

  useEffect(()=>{
GetCatalog()
  },[])
  return (
    <div>
<input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} />
<select onChange={(e)=>setCatalogId(e.target.value)} name="" id="">
{
  catalog.map((e)=>{
    return <option value={e.id}>{e.name}</option>
  })
}
</select>

      <div className='grid grid-cols-3 gap-7 mx-10'>
        {
          data.map(e=>{
            return <div className='flex gap-2 border p-5 rounded-2xl' key={e.id}>
              <h2>id:{e.id}</h2>
              <h1>{e.name}</h1>
              <img className='w-50' src={e.image} alt="" />
            </div>
          })
        }

<div className='flex items-center gap-5'>

<div>
  <select onChange={(e)=>setDataLimit(e.target.value)} name="" id="">
    <option value="5">5</option>
    <option value="10">10</option>
    <option value="20">20</option>
    <option value="50">50</option>
  </select>
</div>
<div className='flex gap-2'>

  {Array(dataTotalPage).fill().map((_, i) => i+1).map((e,i)=>{
   return <button onClick={()=>setDataPage(e)} 
   className={`p-5 border rounded-xl cursor-pointer ${dataPage==e?"bg-gray-100":""} `}>
    {e}</button>
  })}

</div>
</div>

      </div>
    </div>
  )
}

export default Todos