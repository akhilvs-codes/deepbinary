





const ButtonBlock = ({ color, label, onChange }) => {


  return (
    <>
      <div>

        <input value={label} placeholder="button label" onChange={(e) => onChange({ label: e.target.value })}></input>

        <input type="color" className="" onChange={(e) => onChange({ color: e.target.value })} />


        <button style={{ backgroundColor: color }} >{label || "Button"}</button>


      </div>

    </>
  )
}

export default ButtonBlock