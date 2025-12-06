import {useState,useEffect } from "react";
// import './Fetch,css';
function UserDetails() {
    const [UserDetails,setUserDetails] = useState([]);
    useEffect(()=>{
        fetch('https://fakestoreapi.com/users')
        .then(res => res.json())
        .then(data => {
            setUserDetails(data);
        });
    },[]);
// if (loading) return <p className="loading">Loading...</p>
return(
    <div className="User-Details">
        {UserDetails.map(User=>(
            <div key={User.name}>
                <h1>{User.email}</h1>
                <h3>{User.password}</h3>
            </div>
        ))}
    </div>
);
}
export default UserDetails;
