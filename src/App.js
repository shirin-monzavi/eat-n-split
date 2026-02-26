import { use, useState } from "react";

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
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [friends, setFriends] = useState(initialFriends);
  const [currentFriend, setCurrentFriend] = useState(null);

  function handleShowAddFriend() {
    setShowAddFriend((s) => !s);
  }

  function handleAddFriend(friend) {
    setFriends([...friends, friend]);
    setShowAddFriend(false);
  }

  function handleSelection(friend) {
    setCurrentFriend((f) => (f?.id === friend?.id ? null : friend));
    setShowAddFriend(false);
  }

  function handleSplitBill(value) {
    setFriends(
      friends.map((f) =>
        f.id === currentFriend.id ? { ...f, balance: f.balance + value } : f,
      ),
    );
    setCurrentFriend(null);
  }
  return (
    <div className="app">
      <div className="sidebar">
        <FriendList
          friends={friends}
          onSelection={handleSelection}
          currentFriend={currentFriend}
        />
        {showAddFriend && <FormAddFriend onAddFriend={handleAddFriend} />}
        <Button onClick={handleShowAddFriend}>
          {showAddFriend ? "Close" : "Add Friend"}
        </Button>
      </div>
      {currentFriend && (
        <FormSplitBill
          currentFriend={currentFriend}
          onSplitBill={handleSplitBill}
          key={currentFriend.id}
        />
      )}
    </div>
  );
}

function FriendList({ friends, onSelection, currentFriend }) {
  return (
    <ul>
      {friends.map((f) => (
        <Friend
          friend={f}
          key={f.id}
          onSelection={onSelection}
          currentFriend={currentFriend}
        />
      ))}
    </ul>
  );
}

function Friend({ friend, onSelection, currentFriend }) {
  const selectedFriend = friend?.id === currentFriend?.id;

  return (
    <li className={selectedFriend ? "selected" : ""}>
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
      <button className="button" onClick={() => onSelection(friend)}>
        {selectedFriend ? "Close" : "Select"}
      </button>
    </li>
  );
}

function Button({ children, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}

function FormAddFriend({ onAddFriend }) {
  const [name, setName] = useState();
  const [image, setImage] = useState("https://i.pravatar.cc/48");
  function handleAddFriend(e) {
    e.preventDefault();
    if (!name || !image) {
      return;
    }
    const id = crypto.randomUUID();
    const friend = {
      id,
      image: `${image}?=u${id}`,
      name,
      balance: 0,
    };

    onAddFriend(friend);
    setName("");
    setImage("https://i.pravatar.cc/48");
  }

  return (
    <form className="form-add-friend" onSubmit={handleAddFriend}>
      <label>🧑‍🤝‍🧑 Friend Name</label>
      <input
        type="text"
        onChange={(e) => setName(e.target.value)}
        value={name}
      />

      <label>🖼️ Image Url</label>
      <input
        type="text"
        onChange={(e) => setImage(e.target.value)}
        value={image}
      />

      <Button>Add</Button>
    </form>
  );
}

function FormSplitBill({ currentFriend, onSplitBill }) {
  const [bill, setBill] = useState("");
  const [paidUser, setPaidUser] = useState("");
  const [whoIsPayingTheBill, setwhoIsPayingTheBill] = useState("user");
  const paid = bill ? bill - paidUser : "";

  function handleSplitBill(e) {
    e.preventDefault();
    const value = whoIsPayingTheBill === "user" ? paidUser : -paidUser;
    onSplitBill(value);
  }
  return (
    <form className="form-split-bill" onSubmit={handleSplitBill}>
      <h2>Split the bill with {currentFriend?.name}</h2>
      <label>💰 Bill Value</label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />

      <label>💸 Your expense</label>
      <input
        type="text"
        value={paidUser}
        onChange={(e) =>
          setPaidUser(e.target.value > bill ? paidUser : Number(e.target.value))
        }
      />

      <label>💲 {currentFriend?.name} expense</label>
      <input type="text" disabled value={paid} />

      <label>💵 Who is paying the bill?</label>
      <select
        value={whoIsPayingTheBill}
        onChange={(e) => setwhoIsPayingTheBill(e.target.value)}
      >
        <option value="user">You</option>
        <option value="friend">{currentFriend?.name}</option>
      </select>
      <Button>Split the bill</Button>
    </form>
  );
}
