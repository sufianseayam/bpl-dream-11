

import Card from "../../ui/Card.jsx";

const AvailablePlayers = ({ players, setCoin, coin,setSelectedPlayers,selectedPlayers }) => {

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {
                players.map((player, index) => {

                    return (
                       <Card 
                        key={index} 
                        player={player} 
                        setCoin={setCoin} 
                        coin={coin} 
                        setSelectedPlayers={setSelectedPlayers} 
                        selectedPlayers={selectedPlayers}
                       />
                    );
                })
            }
        </div>
    );
};

export default AvailablePlayers;