// src/components/Chat.jsx
import Message from "./Message";

export default function Chat({ messages }) {
    return (
        <div className="chat">
            {messages.map((m, i) => (
                <Message key={i} role={m.role} text={m.text} />
            ))}
        </div>
    );
}