import React from 'react';

function Clock({time}){
    return (
        <div>
            <p>{time.toLocaleString()}</p>
        </div>
    );
};
export default Clock;