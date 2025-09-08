import React, {useState} from 'react';
import StudentCard from './StudentCard'

function App(){
    const students = [
        {id:1, name: 'Nguyen van A', age: '20', lop: 'CNTT1' },
        {id:2, name: 'Tran thi B', age: '21', lop: 'CNTT2' },
        {id:3, name: 'Le Van C', age: '19', lop: 'CNTT3' }
    ];
    return (
        <div style ={{ padding : '20px'}}>
            <h1> Danh Sach Sinh Vien</h1>
            {students.map((sv) => (
                <StudentCard
                    key = {sv.id}
                    name = {sv.name}
                    age = {sv.age}
                    class = {sv.lop} />

            ))}
        </div>
    )

}
export default App;