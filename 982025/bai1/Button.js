import React from 'react';
import './twobutton.css';
function Count({giatri1, giatri2, giatri3}){
 return (
    <div className="button-state">
        <h1> Gia Tri Hien Tai La: {giatri1}</h1>
        <button onClick={giatri2}>+</button>
        <button onClick={giatri3}>-</button>
    </div>
 )
 }
 export default Count;