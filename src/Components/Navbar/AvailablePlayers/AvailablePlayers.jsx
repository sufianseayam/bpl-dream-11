

import Card from "../../ui/Card";

const AvailablePlayers = ({ players }) => {

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {
                players.map((player, index) => {

                    return (
                       <Card player={player} index={index}></Card>
                    );
                })
            }
        </div>
    );
};

export default AvailablePlayers;