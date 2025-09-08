import React, {useState} from 'react';
import AddItemBox from './AddButton';
function App(){
    const [item, setItem] = useState([' ']);
    const [newItem, setNewItem] = useState( ' ')
    const addItem = () => {
        if (newItem.trim() != ' '){
            setItem([...item, newItem]);
            setNewItem(' ');
        }
    }
    return (
        <div>
            <h1> Viec Can Lam</h1>
            <AddItemBox them={addItem} />
            <ul>
                {item.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
        
    );
}
export default App;