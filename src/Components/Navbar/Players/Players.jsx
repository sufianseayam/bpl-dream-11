import React from 'react';
import { useState, use } from 'react';
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers.jsx';
import Selected from '../../SelectedPlayers/Selected.jsx';

const Players = ({playersPromise, setCoin,coin}) => {
    console.log(playersPromise)
    const players =use(playersPromise);
    console.log(players)
    const [selectedType, setSelectedType]=useState("available");
    console.log(selectedType, "selectedType")
    const [selectedPlayers,setSelectedPlayer]=useState([]);
    if (!Array.isArray(players)) {
        throw new Error("PlayerData is not an array");
    }
    return (
        <div className='container mx-auto my-20'>
            <div className='flex justify-between items-center my-5'>
               { selectedType === "available" ?<h2 className='text-2xl font-bold '>Available Players</h2> : selectedType === "selected" && <h2 className='text-2xl font-bold '>Selected Players ({selectedPlayers.length}/11)</h2>}
           
            <div className='flex gap-4'>
                <button className={`btn ${selectedType==="available" ? "bg-[#E7FE29]" : "bg-gray-300"} text-black`} onClick={() => setSelectedType("available")}>Available</button>
                <button className={`btn ${selectedType==="selected" ? "bg-[#E7FE29]" : "bg-gray-300"} text-black`} onClick={() => setSelectedType("selected")}>Selected</button>
            </div>
             </div>
            {selectedType === "available" ? <AvailablePlayers players={players} setCoin={setCoin}  coin={coin} setSelectedPlayers={setSelectedPlayer} selectedPlayers={selectedPlayers} /> : <Selected selectedPlayers={selectedPlayers}></Selected>}   
        </div>
    );
};

export default Players;