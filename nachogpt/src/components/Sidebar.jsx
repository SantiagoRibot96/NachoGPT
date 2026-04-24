// src/components/Sidebar.jsx
export default function Sidebar() {
    return (
        <div className="sidebar">
            <div className="chat-item" style={{display: "flex", flexDirection: "row"}}>
                <h1>NachoGPT</h1>
                <img src="nachogpt.jpg" style={{width: "80px"}}></img>
            </div>
            <button className="new-chat" onClick={() => {window.location.reload()}}>+ New chat</button>
            <div className="chat-item">Conversación 2</div>

            <div className="sidebar-footer">
                Realizado por Ronan © 2026 NachoGPT  
                <br />
                Todos los derechos reservados
            </div>
        </div>
    );
}