import { useState } from "react";

function MessageBoard() {
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState([]);

  function handleSubmit(e){
    e.preventDefault();
    setMessages([...messages, messageText]);
    setMessageText("");
  }

  function handleDelete(messageIndex){
    const newMessage = messages.filter((message,index)=>(index !== messageIndex));
    setMessages(newMessage);
  }
  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
      <form onSubmit={handleSubmit}>
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
          />
        </label>
        <button className="submit-message-button" type="submit">Submit</button>
      </form>
      </div>
      <div class="board">
        {messages.map((message,index)=>(
          <div className="message" key={index}>
            <h1>{message}</h1>
          <button className="delete-button" onClick={() => handleDelete(index)}>x</button>
        </div>
          ))
        }
      </div>
    </div>
  );
}

export default MessageBoard;
