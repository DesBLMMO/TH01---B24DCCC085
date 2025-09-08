import React, {useState} from 'react';
function AddItemBox({ them }){
    const [inputItem, setinputItem] = useState(' ');
    const inpubox = () => {
        them(inputItem);
        setinputItem('');
    };
    return (
        <div>
            <input
                type="text"
                placeholder=" "
                value={inputItem}
                onChange={(e) => setinputItem(e.target.value)} />
            <button onClick={inpubox}>Them</button>
        </div>
    );
}
export default AddItemBox;