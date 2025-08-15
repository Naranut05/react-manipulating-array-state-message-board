import { useState } from "react";

function MessageBoard() {
  const [message, setMessage] = useState([]);
  const [newMessage, setnewMessage] = useState("");

  const addMessage = () => {
    setMessage([...message, newMessage]);
  };

  const delete_item = (index_item) => {
    const filter_NewData = message.filter(
      (item, index) => index !== index_item
    );

    setMessage(filter_NewData);
  };

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={newMessage}
            onChange={(e) => setnewMessage(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={addMessage}>
          Submit
        </button>
      </div>
      {message.map((item, index) => {
        return (
          <div class="board" key={index}>
            <div className="message">
              <h1>{item}</h1>
              <button
                className="delete-button"
                onClick={() => {
                  delete_item(index);
                }}
              >
                x
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default MessageBoard;
