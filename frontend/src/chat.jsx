
import { useState } from "react";
import {
  Search, Send, Paperclip, Smile, Phone, Video,
  MoreVertical, MessageCircle
} from "lucide-react";
import "./chat.css";

const initialChats = [
  { id: 1, name: "Rahul Sharma", message: "Hey! How are you?", time: "10:42 AM", color: "#7667f8", online: true },
  { id: 2, name: "Priya Patel", message: "Let's catch up soon!", time: "9:30 AM", color: "#ed8aab", online: true },
  { id: 3, name: "Amit Verma", message: "Thanks for the update.", time: "Yesterday", color: "#36a99b", online: false },
  { id: 4, name: "Sneha Joshi", message: "Sent you the files.", time: "Yesterday", color: "#e4a34d", online: false },
  { id: 5, name: "Karan Mehta", message: "See you tomorrow!", time: "Monday", color: "#568bd7", online: true },
];

function Chat() {
  const [chats, setChats] = useState(initialChats);
  const [active, setActive] = useState(initialChats[0]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const [chatMessages, setChatMessages] = useState({
    1: [
      { id: 1, text: "Hey! How are you doing?", mine: false, time: "10:35 AM" },
      { id: 2, text: "I'm doing great!", mine: true, time: "10:37 AM" }
    ],
    2: [
      { id: 3, text: "Hello Priya!", mine: true, time: "10:30 AM" },
      { id: 4, text: "Hi! How are you?", mine: false, time: "10:32 AM" }
    ],
    3: [{ id: 5, text: "Thanks for the update.", mine: false, time: "Yesterday" }],
    4: [{ id: 6, text: "Sent you the files.", mine: false, time: "Yesterday" }],
    5: [{ id: 7, text: "See you tomorrow!", mine: false, time: "Monday" }]
  });

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: message.trim(),
      mine: true,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    setChatMessages(prev => ({
      ...prev,
      [active.id]: [...(prev[active.id] || []), newMessage]
    }));

    setChats(prev => prev.map(chat =>
      chat.id === active.id
        ? { ...chat, message: newMessage.text, time: newMessage.time }
        : chat
    ));

    setMessage("");
  };

  const currentMessages = chatMessages[active.id] || [];

  return (
    <div className="chat-app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><MessageCircle /></div>
          <h2>Chatter<span>.</span></h2>
        </div>

        <div className="profile">
          <div className="avatar my-avatar">S</div>
          <div>
            <h4>Siddheshwar</h4>
            <p>My Account</p>
          </div>
          <MoreVertical className="more-icon" />
        </div>

        <h3 className="section-title">MESSAGES</h3>

        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Search conversations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="chat-list">
          {chats.filter(chat =>
            chat.name.toLowerCase().includes(search.toLowerCase())
          ).map(chat => (
            <div
              key={chat.id}
              className={`chat-item ${active.id === chat.id ? "selected" : ""}`}
              onClick={() => setActive(chat)}
            >
              <div className="avatar" style={{ background: chat.color }}>
                {chat.name.charAt(0)}
                {chat.online && <span className="online-dot" />}
              </div>
              <div className="chat-info">
                <div className="chat-top">
                  <h4>{chat.name}</h4>
                  <span>{chat.time}</span>
                </div>
                <p>{chat.message}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          Made with ❤️ for better conversations
        </div>
      </aside>

      <main className="conversation">
        <header className="chat-header">
          <div className="header-user">
            <div className="avatar" style={{ background: active.color }}>
              {active.name.charAt(0)}
              {active.online && <span className="online-dot" />}
            </div>
            <div>
              <h3>{active.name}</h3>
              <p>{active.online ? "● Online" : "Offline"}</p>
            </div>
          </div>

          <div className="header-actions">
            <Phone />
            <Video />
            <MoreVertical />
          </div>
        </header>

        <div className="messages-area">
          <div className="date-label">TODAY</div>

          {currentMessages.map(msg => (
            <div
              key={msg.id}
              className={`message-row ${msg.mine ? "sent" : "received"}`}
            >
              <div className="message-bubble">
                <p>{msg.text}</p>
                <span>{msg.time} {msg.mine ? "✓✓" : ""}</span>
              </div>
            </div>
          ))}
        </div>

        <form className="message-form" onSubmit={sendMessage}>
          <Paperclip className="attach-icon" />
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`Message ${active.name}...`}
          />
          <Smile className="smile-icon" />
          <button type="submit">
            <Send size={19} />
          </button>
        </form>
      </main>
    </div>
  );
}

export default Chat;
