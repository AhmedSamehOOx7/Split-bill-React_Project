 import React, { useState } from 'react'
import FriendsList from "./Components/FriendsList"
import AddFriends from "./Components/AddFriends"
 import SplitBill from "./Components/SplitBill"
import Button from './Components/Button'
import "./index.css"

 const App = () => {
    const initialFriends = [
    {
      id: 118836,
      name: "Clark",
      image: "https://i.pravatar.cc/48?u=118836",
      balance: -7,
    },
    {
      id: 933372,
      name: "Sarah",
      image: "https://i.pravatar.cc/48?u=933372",
      balance: 20,
    },
    {
      id: 499476,
      name: "Anthony",
      image: "https://i.pravatar.cc/48?u=499476",
      balance: 0,
    },
  ];
  const [friends , setFriends] = useState(initialFriends) ; 
  const[open , isOpen] = useState(false) ; 
  const [selectedFriend , setSelectedFriend] = useState(null) ; 



  const handleOpen = () =>
  {
    isOpen((open)=> !open) ; 
  }
const addFriends = (friend)=>
{ 
  setFriends(friends => [...friends , friend]) ; 

}

  let handleSelected = (friend)=>
  {
    setSelectedFriend((cur) => cur?.id=== friend.id ? null : friend ) ; 
  }
  let onSplitBill = (value) =>
  {
    setFriends(friends => friends.map(friend => friend.id === selectedFriend.id ? {...friend , balance: friend.balance + value } : friend))
  }

    
   return (
     <div className='app'>
    <div className='sidebar'>
   <FriendsList friends={friends}  onSelected = {handleSelected} onfriend = {selectedFriend}/>
   {open && <AddFriends  onAddFriend={addFriends}/>}
    <Button onClick={handleOpen} > Add Friend  </Button>
      </div>

      {selectedFriend && <SplitBill onSplitBill = {onSplitBill} friend = {selectedFriend} />}
     </div>
   )
 }
 
 export default App
 