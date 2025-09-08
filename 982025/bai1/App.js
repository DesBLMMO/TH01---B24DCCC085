import React, {useState} from 'react';
import './Button.js';
import React from 'react';
import './twobutton.css';
import React, {useState} from 'react';
function App(){
    const [x, setx] = useState(0);
    const nuttcong = () => setCount(x+1);
    const nuttru = () => setCount(x -1);
    return (
        <div>
            <Count 
                giatri1={x}
                giatri2={nuttcong}
                giatri3={nuttru}
                />
        </div>
    );
}
export default App;