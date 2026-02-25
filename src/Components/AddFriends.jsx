import React, { useState } from 'react'
import Button from './Button';
const AddFriends = ({onAddFriend}) => {

    const [name , setName] = useState([]) ; 
    const [image , setImage] = useState("https://i.pravatar.cc/48?u=499476") ; 

 const handleSubmit= (e)=>
 {
  e.preventDefault() ; 

  const id = crypto.randomUUID() ; 
  const newFriend = {
    id, 
    name, 
    image : `${image}?=${id}` , 
    balance: 20 , 
    
  }
  onAddFriend(newFriend) ; 
  setName("")
  setImage(image); 
 }
  return (
 
    <form className="form-add-friend" onSubmit={handleSubmit}>
      <label>👫 Friend name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label>🌄 Image URL</label>
      <input
        type="text"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <Button>Add</Button>
  </form>
  )
}

export default AddFriends
