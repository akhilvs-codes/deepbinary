



import React from 'react'

const Sidebar = ({addBlock}) => {
  return (
    <div className='flex flex-col gap-2'>
    <button onClick={()=>addBlock("text")}>Add text</button>
    <button onClick={()=>addBlock("image")}>Add image</button>
    <button onClick={()=>addBlock("button")}>Add button</button>
    </div>
    

  )
}

export default Sidebar


