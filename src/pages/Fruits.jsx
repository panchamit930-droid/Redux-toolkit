import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { deleteFruit } from '../slice/fruitSlice';

const Fruits = () => {
    const fruit = useSelector((state) => state.fruits.fruit);
    const dispatch=useDispatch()
    const handleDelete = (index) => {
        const is_Confirm= window.confirm("Are you sure you want to delete this fruit")
        if(is_Confirm){
            dispatch(deleteFruit(index))
        }
    }
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Fruits</h1>
      <div>
        {fruit.map((item, i) => (
          <div key={i}>
            <p>Fruit : {item.fruit}</p>
            <p>Description : {item.description}</p>

            <button onClick={() => handleDelete(i)}>Delete</button>
            <hr />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Fruits
