import { useEffect, useState } from "react"





export const useLocalStorage = <T>(key: string, initialState: T) => {


    const [blocks, setBlocks] = useState<T>(() => {

        const localData = localStorage.getItem(key)
       return localData ? JSON.parse(localData) : initialState

    })

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(blocks))
    }, [blocks])


    return [blocks,setBlocks] as const



}

