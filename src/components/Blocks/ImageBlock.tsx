import React from "react"

const ImageBlock = ({ imageUrl, updateBlock }: { imageUrl?: string, updateBlock: (url: string) => void }) => {

  console.log(imageUrl, "image");

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if(!file) return
    const url = URL.createObjectURL(file)
    console.log(file, url);
    updateBlock(url)
    return url
  }

  return (
    <>
      <div className="flex flex-col">
        <input type="file" onChange={handleUpload}></input>
        {imageUrl && <img src={imageUrl} className=" w-2xs h-16" />}
      </div>

    </>
  )
}

export default React.memo(ImageBlock)