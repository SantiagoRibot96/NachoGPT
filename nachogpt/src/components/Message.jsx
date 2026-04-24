// src/components/Message.jsx
export default function Message({ role, text }) {
    return (
        <div className={`message ${role}`}>
            <div className="message-content">
                {text}
            </div>
        </div>
    );
}