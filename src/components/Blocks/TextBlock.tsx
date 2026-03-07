import React from "react"




const TextBlock = ({ text, updateBlock }:{ text?: string, updateBlock: (url: string) => void }) => {
  return (
    <div>

      <textarea
      value={text} onChange={(e)=>updateBlock(e.target.value)} placeholder='Enter your text here'>


      </textarea>

    </div>
  )
}

export default React.memo(TextBlock)