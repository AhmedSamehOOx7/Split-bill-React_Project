import React from "react";
import Friend from "./Friend";

const FriendsList = ({friends , onSelected , onfriend}) => {

  return (
    <div>
      <ul>
        {friends.map((friend) => (
          <Friend friend={friend} key={friend.id} onmyfriend= {onfriend} onSelected={onSelected} />
        ))}
      </ul>
    </div>
  );
};

export default FriendsList;
