import React, {useState} from 'react';
import ColorBox from './colorBox'
function App(){
    const colors = ['red', 'green', 'blue', 'yellow'];
    const [CurColor, setCurColor] = useState(colors[0]);

    return (
        <div>
            {colors.map((color) => (
                <button 
                    key={color}
                    onClick={() => setCurColor(color)}
                    style={{
                        backgroundColor: color,
                        color: '#fff',
                        marginRight: '3px',
                        padding : '10px 15px',
                        border: '2px solid black',

                    }}
                    > {color}</button>

            ))}
            <ColorBox color={CurColor} />
        </div>
    )

}
export default App;