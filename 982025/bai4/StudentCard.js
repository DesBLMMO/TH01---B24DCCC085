import React, {useState} from 'react';

function StudentCard({name, age, lop}){
    const [Detail, setDetail] = useState(false);
    return (
        <div 
            style={{
                border: '2px solid #ccc',
                padding : '20px',
                marginBottom: '10px',
                borderRadius : '5px',
                width : '200px'
            }}
            >
                <h3>{name}</h3>
                {Detail && (
                    <div>
                        <p>Tuoi: {age} </p>
                        <p>Lop: {lop} </p>
                    </div>
                )}
                <button onClick={() =>setDetail(!Detail)} >{Detail ? 'An Chi Tiei' : 'Chi Tiet'}</button>
            </div>
    )
}
export default StudentCard;