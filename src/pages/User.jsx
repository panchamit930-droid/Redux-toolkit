import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteUser } from "../slice/userSlice";

const User = () => {
    const user = useSelector((state) => state.users.user);
    const dispatch = useDispatch();
  console.log(user);
  const handleDelete = (index) => {
    const is_Confirm= window.confirm("Are you sure you want to selete this user")
    if(is_Confirm){
        dispatch(deleteUser(index))
    }
    
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Users</h1>
      <div>
        {user.map((item, i) => (
          <div key={i}>
            <p>Name : {item.name}</p>
            <p>Email : {item.email}</p>
            <p>City : {item.city}</p>
            <button onClick={() => handleDelete(i)}>Delete</button>
            <hr />
          </div>
        ))}
      </div>
    </div>
  );
};

export default User;
