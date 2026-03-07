



import TextBlock from './Blocks/TextBlock'
import ImageBlock from './Blocks/ImageBlock'
import ButtonBlock from './Blocks/ButtonBlock'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from "@dnd-kit/utilities"
import type { Block } from '../types/blockTypes'

const MainArea = ({ block, updateBlock }: {
  block: Block
  updateBlock: (id: string, data: any) => void
}) => {

  const { transform, setNodeRef, attributes, listeners, transition } = useSortable({ id: block.id })

  return (
    <>

      <div className='flex w-full justify-between mt-3'
        style={{ transform: CSS.Transform.toString(transform), transition }}
        ref={setNodeRef}
      >

        <div>

          {block.type == "text" && (

            <TextBlock text={block.text}
              updateBlock={(text: string) => updateBlock(block.id, { text })} />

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

        <div  {...attributes} {...listeners} className="cursor-grab mb-2 w-2xs">
          ☰
        </div>


      </div>





    </>
  )
}

export default MainArea