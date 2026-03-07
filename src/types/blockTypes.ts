


export type BlockType = "text" | "image" | "button"

export interface Block {
    id: string;
    type: BlockType;
    text?: string;
    imageUrl?: string;
    label?: string;
    color?: string;
}