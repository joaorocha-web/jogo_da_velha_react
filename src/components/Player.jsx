import {useState} from 'react';

export default function Player({player, symbol, isActive, onChangeName}) {
    const [isEditing, setIsEditing] = useState(false);

    function handleEditClick() {
        setIsEditing(prev => !prev);

        if(isEditing)
            onChangeName(symbol, player.name);
    }

    function handleChange(event) {
        setPlayerName(event.target.value)
    }

    let editablePlayerName = <span className="player-name">{player.name}</span>;

    if(isEditing) {
        editablePlayerName = <input type="text" name="player-name" value={player.name} onChange={handleChange}/>
    }

    return <li className={isActive ? 'active' : undefined}>
        <span className="player">
            <img src={player.avatar} alt="character-icon"/>
         {editablePlayerName}
        </span>
        <button onClick={() => handleEditClick()}>{isEditing ? 'Salvar' : 'Editar'}</button>
    </li>
}