import React from "react";

const ButtonBlock = ({ color, label, onChange }:{color?:string,label?:string,onChange:(data: { label?: string; color?: string })=>void}) => {


  return (
    <>
      <div className="flex flex-col">

        <input value={label} placeholder="button label" onChange={(e) => onChange({ label: e.target.value })}></input>

        <input type="color" className="" onChange={(e) => onChange({ color: e.target.value })} />

        <button style={{ backgroundColor: color }} >{label || "Button"}</button>

      </div>

    </>
  )
}


export default React.memo(ButtonBlock)
