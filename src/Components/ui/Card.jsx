import React from 'react';
import { FaUser, FaFlag } from "react-icons/fa";

const Card = ({ player, index }) => {
    return (
         <div
                            key={index}
                            className="card bg-base-100 shadow-sm border"
                        >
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

                                    <button className="btn btn-outline btn-sm">
                                        Choose Player
                                    </button>
                                </div>

                            </div>
                        </div>
    );
};

export default Card;