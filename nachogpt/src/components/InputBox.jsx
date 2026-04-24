// src/components/InputBox.jsx
import { useState } from "react";

export default function InputBox({ onSend }) {
    const [input, setInput] = useState("");

    const handleSend = () => {
        if (!input.trim()) return;
        onSend(input);
        setInput("");
    };

    return (
        <div className="input-container">
            <div className="input-box">
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Send a message..."
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend}>➤</button>
            </div>
        </div>
    );
}