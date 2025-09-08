import React, {useState, useEffect} from 'react';
import Clock from './Clock'
function App(){
    const [Time, setTime] = useState(new Date());
    
    useEffect(() => {
        const timing = setInterval(() => {
            setTime(new Date());
        }, 1000)
        return () => clearInterval(timing);
    }, [])
    return (
        <div>
            <h1> Dong Ho </h1>
            <Clock time={Time}/>
        </div>
    )
}
export default App;