import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setUsers } from "../slice/userSlice";
import { useNavigate } from "react-router-dom";
import { setFruits } from "../slice/fruitSlice";

const Home = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "",
  });
  const [fruitData, setFruitData]=useState({
    fruit:"",
    description:""
  })
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setFruitData({...fruitData, [name]: value})
  };
  console.log(formData);
  console.log(fruitData);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("user created")
    dispatch(setUsers(formData))
    setTimeout(()=>{
        navigate("/user")
    },2000)
    
  };

  const handleFruitSubmit=(e)=>{
    e.preventDefault()
    alert("New fruit created")
    dispatch(setFruits(fruitData))
    setTimeout(()=>{
      navigate("/fruits")
    },2000)
  }

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Create user</h1>
      <form
        onSubmit={handleSubmit}
        action=""
        style={{
          textAlign: "center",
          backgroundColor: "wheat",
          padding: "30px",
          marginLeft: "200px",
          marginRight: "200px",
          borderRadius: "30px",
        }}
      >
        <input
          type="text"
          placeholder="Enter name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        <br /> <br />
        <input
          type="email"
          placeholder="Enter email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />{" "}
        <br /> <br />
        <input
          type="text"
          placeholder="Enter city"
          name="city"
          value={formData.city}
          onChange={handleChange}
        />
        <br /> <br />
        <button type="submit">Submit</button>
      </form>
      <h1 style={{ textAlign: "center" }}>Create fruits</h1>
      <form
        onSubmit={handleFruitSubmit}
        action=""
        style={{
          textAlign: "center",
          backgroundColor: "wheat",
          padding: "30px",
          marginLeft: "200px",
          marginRight: "200px",
          borderRadius: "30px",
        }}
      >
        <input
          type="text"
          placeholder="Enter Fruit"
          name="fruit"
          value={fruitData.fruit}
          onChange={handleChange}
        />
        <br /> <br />
        <textarea
          type="text"
          placeholder="Enter description"
          name="description"
          value={fruitData.description}
          onChange={handleChange}
        />
        <br /> <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Home;
