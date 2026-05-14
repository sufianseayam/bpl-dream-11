import React from 'react';
import { use } from 'react';
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers';

const Players = ({playersPromise}) => {
    console.log(playersPromise)
    const players =use(playersPromise);
    console.log(players)
    if (!Array.isArray(players)) {
        throw new Error("PlayerData is not an array");
    }
    return (
        <div className='container mx-auto '>
            <h1>Players : {players.length}</h1> 
            <AvailablePlayers  players ={players}></AvailablePlayers>   
        </div>
    );
};

export default Players;