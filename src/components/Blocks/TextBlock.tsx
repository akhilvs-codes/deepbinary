



const TextBlock = ({ text, updateBlock }) => {
  return (
    <div>

      <textarea
        value={text} onChange={updateBlock} placeholder='Enter your text here'>


      </textarea>

    </div>
  )
}

export default TextBlock