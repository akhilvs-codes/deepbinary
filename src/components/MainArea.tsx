



import TextBlock from './Blocks/TextBlock'
import ImageBlock from './Blocks/ImageBlock'
import ButtonBlock from './Blocks/ButtonBlock'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from "@dnd-kit/utilities"

const MainArea = ({ block, updateBlock }) => {
  console.log(block.data, "mainArea");

  const { transform, setNodeRef, attributes, listeners,transition } = useSortable({ id: block.id })




  return (
    <>

      <div className='flex'


        style={{ transform: CSS.Transform.toString(transform),transition }}
        ref={setNodeRef} {...attributes} {...listeners}
      >

        {block.type == "text" && (

          <TextBlock text={block.text}
            updateBlock={(value: string) => updateBlock(block.id, { text: value })} />

        )}


        {block.type == "image" && (

          <ImageBlock imageUrl={block.imageUrl}
            updateBlock={(url: string) => updateBlock(block.id, { imageUrl: url })} />

        )}


        {block.type == "button" && (

          <ButtonBlock color={block.color} label={block.label}
            onChange={(data) => updateBlock(block.id, data)} />

        )}




      </div>





    </>
  )
}

export default MainArea