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

export default function App() {
  return (
    <div className="app">
      <div className="sidebar">
        <FriendList />
      </div>
    </div>
  );
}

function FriendList() {
  const friends = initialFriends;

  return (
    <ul>
      {friends.map((f) => 
        <Friend friend={f} key={f.id} />
      )
      }
    </ul>
  );
}

function Friend({ friend }) {
  return (
    <li>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>
      {friend.balance < 0 && (
        <p className="red">
          You Ows {friend.name} {Math.abs(friend.balance)} Money
        </p>
      )}

      {friend.balance > 0 && (
        <p className="green">
          {friend.name} Ows You {Math.abs(friend.balance)} Money
        </p>
      )}

      {friend.balance === 0 && (
        <p className="green">You and your friend {friend.name} are even.</p>
      )}
      <button className="button">Select</button>
    </li>
  );
}
