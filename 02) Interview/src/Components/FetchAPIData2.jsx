import React, { useEffect, useState } from "react";

const FetchAPIData2 = () => {
  const [users, setUsers] = useState([]);

  const fecthUsers = async function fetchUsers() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fecthUsers();
  },[]);

  return (
    <div>
      {users.map((u) => {
        return <p key={u.id}>{u.username}</p>;
      })}
    </div>
  );
};

export default FetchAPIData2;
