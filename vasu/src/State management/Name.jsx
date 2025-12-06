import {useState } from 'react';
function Name() {
    const [Name,setname] = useState("Name");
    function Surname() {
        setname("Yelamarthi");
    }
    function Lastname() {
        setname("SatyaVasavi");
    }
    function Fullname() {
        setname("Yelamarthi SatyaVasavi");
    }
    return(
        <div>
            <h2>Student Name: {Name}</h2>
            <button onClick={Surname}>Yelamarthi</button>
            <button onClick={Lastname}>SatyaVasavi</button>
            <button onClick={Fullname}>Yelamarthi SatyaVasavi</button>

        </div>
    );
}
export default Name;