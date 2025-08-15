import { useState } from "react";

function MessageBoard() {
  const [_inputText, _setInputText] = useState("");
  const [_boardData, _setBoardData] = useState([]);

  const _handleAddToBoard = () => {
    _setBoardData((prev) => [...prev, _inputText]);
    _setInputText("");
  };

  const _handleDelete = (index) => {
    const tempData = _boardData.filter((_, i) => i !== index);
    _setBoardData(tempData);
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
            value={_inputText}
            onChange={(e) => _setInputText(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={_handleAddToBoard}>
          Submit
        </button>
      </div>
      <div class="board">
        {_boardData &&
          _boardData.map((e, i) => (
            <div key={i} className="message">
              <h1>{e}</h1>
              <button
                className="delete-button"
                onClick={() => _handleDelete(i)}
              >
                x
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}

export default MessageBoard;
