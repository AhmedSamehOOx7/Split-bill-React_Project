import React, { useState } from 'react'
import Button from './Button'

const SplitBill = ({friend , onSplitBill}) => {
  const [bill , setBill] = useState("") ; 
  const [paidByuser , setPaidbyuser] = useState("") ; 
  const [Whopaid , setWhopaid] = useState("") ; 
  const paidbyfriend = bill ? bill  - paidByuser  : "" ; 

 let handelBill =  (e) => 
 {
    e.preventDefault() ; 
    if(!bill || !paidByuser) return ; 

    
   
    onSplitBill( Whopaid === "user" ? paidbyfriend :  -paidByuser ); 
 }
  
    return (
    <div>
      <form action=""className="form-split-bill" onSubmit={handelBill}>
      <h2>Split a bill  With {friend.name} </h2>
      <label htmlFor="BILL">Bill value</label>
      <input type="text" name="" id="" value={bill} onChange={(e) => setBill(Number(e.target.value))} />

      <label htmlFor="">Your expense</label>
      <input type="text"  value={paidByuser} onChange={(e)=> setPaidbyuser(Number(e.target.value) > bill ? paidByuser : Number(e.target.value))}/>

      <label htmlFor="">{friend.name}</label>
      <input type="text"  value={paidbyfriend}disabled/>

      <label htmlFor="">Who is paying the bill</label>
      <select name="" id="" value={Whopaid} onChange={(e)=>setWhopaid(e.target.value)}>
        <option value="user">You</option>
        <option value="friend"> Friend</option>
      </select>
      <Button>Split Bill</Button>
      </form>
    </div>
  )
}

export default SplitBill
