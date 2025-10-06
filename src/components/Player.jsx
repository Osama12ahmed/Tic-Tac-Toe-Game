import { useState } from "react"

export default function Player({ name, sympol, isActive }) {
  const [playerName, setPlayerName] = useState(name)
  const [isEdit, setIsEdit] = useState(false);

  let editPlayerName = <span className="player-name">{playerName}</span>

  function handelEditClick() {
    setIsEdit(isEdit ? false : true)
  }

  function handelChange(event) {
    setPlayerName(event.target.value)
  }

  if (isEdit) {
    editPlayerName = <input type="text" required defaultValue={playerName} onChange={handelChange} />
  }

  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {editPlayerName}
        <span className="player-symbol">{sympol}</span>
      </span>
      <button onClick={handelEditClick}>{isEdit ? "Save" : "Edit"}</button>
    </li>
  )
}