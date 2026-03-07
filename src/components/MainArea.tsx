



import React from 'react'
import TextBlock from './Blocks/TextBlock'
import ImageBlock from './Blocks/ImageBlock'
import ButtonBlock from './Blocks/ButtonBlock'

const MainArea = ({block,updateBlock}) => {
  console.log(block.data,"mainArea");
  
  return (
   <>
   
   <div className='flex'>

    {block.type=="text" &&(

    <TextBlock  text={block.text} 
     updateBlock={(value:string)=>updateBlock(block.id,{text:value})} />

    )}


    {block.type=="image" &&(

    <ImageBlock  imageUrl={block.imageUrl} 
     updateBlock={(url:string)=>updateBlock(block.id,{imageUrl:url})} />

    )}

    
    {block.type=="button" &&(

     <ButtonBlock color={block.color} label={block.label}
     onChange={(data)=>updateBlock(block.id,data)} />

    )}




   </div>
   

   
   
   
   </>
  )
}

export default MainArea