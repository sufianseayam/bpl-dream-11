import React from 'react';
import { FaUser, FaFlag } from "react-icons/fa";
import { useState } from 'react';

const Card = ({ player, setCoin, coin, setSelectedPlayers, selectedPlayers }) => {
    const [isSelected, setisSelected] = useState(false);
    
    const handleChooseplayer = () => {
        if (isSelected) {
            alert("Player already selected!");
            return;
        }

        if (coin < player.price) {
            alert("Not enough coins to purchase this player!");
            return;
        }

        setCoin(prevCoin => prevCoin - player.price);
        setSelectedPlayers(prevSelected => [...prevSelected, player]);
        setisSelected(true);
        alert(`${player.playerName} has been selected!`);
    };

    return (
        <div className="card bg-base-100 shadow-sm border">
            <figure className='h-64 overflow-hidden'>
                <img
                    className='w-full h-full object-cover'
                    src={player.playerImage}
                    alt={player.playerName}
                />
            </figure>

            <div className="card-body">

                <h2 className="card-title text-xl">
                    <FaUser />
                    {player.playerName}
                </h2>

                <div className='flex justify-between items-center'>

                    <div className='flex items-center gap-2'>
                        <FaFlag />
                        <p>{player.playerCountry}</p>
                    </div>

                    <button className="btn btn-sm">
                        {player.playerType}
                    </button>

                </div>

                <div className="divider my-1"></div>

                <p className='text-lg font-bold'>
                    Rating: {player.rating}
                </p>

                <div className='font-semibold flex justify-between items-center'>
                    <p>{player.battingStyle}</p>
                    <p>{player.bowlingStyle}</p>
                </div>

                <div className="card-actions justify-between items-center mt-3">
                    <p className='font-semibold'>
                        Price: ${player.price}
                    </p>

                    <button
                        className="btn btn-outline btn-sm"
                        onClick={handleChooseplayer}
                        disabled={isSelected}
                    >
                        {isSelected ? "Selected" : "Choose player"}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Card;