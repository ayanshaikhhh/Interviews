import React, { useEffect, useState } from 'react'

const FetchAPIData = () => {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(data => setUsers(data));
        
    },[]);
    console.log(users);


  return (
    <div>
        <h2>user list</h2>

        {users.map((user) => {
            return <p key={user.id}>{user.username}</p>

        })}
      
    </div>
  )
}

export default FetchAPIData
