import axios from 'axios'
import React, { useState, useEffect } from 'react'
import Card from './Components/Card'

const App = () => {
  const [userData, setuserData] = useState([])

  const [index, setindex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setuserData(response.data)
    console.log(response.data)
  }
  useEffect(() => {
    getData()
  }, [index])


  let prinUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -tracking-x-1/2 -tracking-t-1/2 font-semibold'>Loading....</h3>

  if (userData.length > 0) {
    prinUserData = userData.map(function (elem, idx) {
      return < div key={idx} >
        <Card elem={elem} />
      </div >
    })
  }

  return (
    <div className='overflow-auto bg-black h-screen p-4 text-white'>


      <div
        className='flex flex-wrap gap-4 justify-center items-center'
      >{prinUserData}</div>
      <div className="flex justify-center gap-6 items-center p-4">
        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
          onClick={() => {
            if (index > 1) {
              setindex(index - 1)
              setuserData([])
            }
          }}>Prev</button>
        <h3>Page {index}</h3>
        <button className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
          onClick={() => {
            setuserData([])
            setindex(index + 1)
          }}>Next</button>
      </div>
    </div>
  )
}

export default App