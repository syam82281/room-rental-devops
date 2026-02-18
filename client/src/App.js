import { useEffect, useState } from "react";

function App() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetch("http://18.116.46.184:5000/rooms")
      .then(res => res.json())
      .then(data => setRooms(data));
  }, []);

  return (
    <div>
      <h1>Room Rental Website 🚀</h1>
      {rooms.map((room, index) => (
        <div key={index}>
          <h3>{room.title}</h3>
          <p>{room.location}</p>
          <p>₹ {room.price}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;
