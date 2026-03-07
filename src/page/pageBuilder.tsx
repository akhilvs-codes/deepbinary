
import Sidebar from "../components/Sidebar"
import MainArea from "../components/MainArea"
import { useLocalStorage } from "../hooks/useLocalStorage"


export type BlockType = "text" | "image" | "button"

export interface Block {
    id: string;
    type: BlockType;
    content?: string;
    imageUrl?: string;
    label?: string;
    color?: string;
}


const PageBuilder = () => {

    const [blocks, setBlocks] = useLocalStorage<Block[]>("blocks", [])

    const addBlock = (type: BlockType) => {
        const id = Math.random().toString(36).slice(2, 8)
        setBlocks(prev => [...prev, { id, type }])
    }



    const updateBlock = (id: string, data) => {


        setBlocks(prevBlocks => {
            return prevBlocks.map(prevBlock => {

                if (prevBlock.id == id) {
                    return { ...prevBlock, ...data }
                }
                return prevBlock
            })
        })
    }





    return (
        <>

            <div className="flex">

                <div className="w-2xl h-screen overflow-auto">
                    {blocks.map(block => (
                        <MainArea key={block.id} block={block} updateBlock={updateBlock} />

                    ))}
                </div>

                <div className="flex items-center">

                    <Sidebar addBlock={addBlock}></Sidebar>
                </div>


            </div>





        </>
    )
}

export default PageBuilder