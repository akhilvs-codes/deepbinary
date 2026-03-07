
import Sidebar from "../components/Sidebar"
import MainArea from "../components/MainArea"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { DndContext, closestCenter   } from "@dnd-kit/core"
import { SortableContext,  verticalListSortingStrategy,arrayMove} from "@dnd-kit/sortable"
import type { Block, BlockType } from "../types/blockTypes"
import type { DragEndEvent } from "@dnd-kit/core";
import { useCallback } from "react"




const PageBuilder = () => {

    const [blocks, setBlocks] = useLocalStorage<Block[]>("blocks", [])

    const addBlock = (type: BlockType) => {
        const id = Math.random().toString(36).slice(2, 8)
        setBlocks(prev => [...prev, { id, type }])
    }


    const updateBlock = useCallback((id: string, data: Block) => {

        setBlocks(prevBlocks => {
            return prevBlocks.map(prevBlock => {

                if (prevBlock.id == id) {
                    return { ...prevBlock, ...data }
                }
                return prevBlock
            })
        })
    },[])

    const handleDragEnd = (event:DragEndEvent ) => {
        const { active, over } = event
        if (!over || active.id === over.id) return

        setBlocks(prev => {
            const oldIndex = prev.findIndex(block => block.id == active.id)
            const newIndex = prev.findIndex(block => block.id == over.id)

            return arrayMove(prev, oldIndex, newIndex)
        })
    }


    return (
        <>

            <div className="flex">

                <div className="w-2xl h-screen overflow-auto">

                    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                        <SortableContext items={blocks.map(block => block.id)}
                            strategy={verticalListSortingStrategy}
                        >

                            {blocks.map(block => (
                                <MainArea key={block.id} block={block} updateBlock={updateBlock} />

                            ))}
                        </SortableContext>
                    </DndContext>
                </div>

                <div className="flex items-center">
                    <Sidebar addBlock={addBlock}></Sidebar>
                </div>


            </div >

        </>
    )
}

export default PageBuilder