import React, { useEffect, useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("");
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadTickets = async () => {
    try {
      const res = await fetch("/api/tickets");
      const data = await res.json();
      setTickets(data);
    } catch (err) {
      console.log("Failed to load tickets", err);
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const submitTicket = async (e) => {
    e.preventDefault();

    if (!title || !message) {
      alert("Title and message are required");
      return;
    }

    setLoading(true);

    try {
      await fetch("/api/tickets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          message,
          category
        })
      });

      setTitle("");
      setMessage("");
      setCategory("");
      await loadTickets();
    } catch (err) {
      alert("Something went wrong");
      console.log(err);
    }

    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1>Ticket Analyzer</h1>
        <p>Submit a support ticket and analyze its sentiment using AI.</p>

        <form onSubmit={submitTicket} style={styles.form}>
          <input
            style={styles.input}
            placeholder="Ticket title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            style={styles.textarea}
            placeholder="Ticket message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <input
            style={styles.input}
            placeholder="Category optional"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <button style={styles.button} type="submit">
            {loading ? "Analyzing..." : "Submit Ticket"}
          </button>
        </form>

        <h2>Ticket History</h2>

        {tickets.length === 0 ? (
          <p>No tickets yet.</p>
        ) : (
          tickets.map((ticket) => (
            <div key={ticket.id} style={styles.card}>
              <h3>{ticket.title}</h3>
              <p>{ticket.message}</p>
              <p><b>Category:</b> {ticket.category || "N/A"}</p>
              <p><b>Sentiment:</b> {ticket.sentiment}</p>
              <p><b>Confidence:</b> {Number(ticket.confidence).toFixed(3)}</p>
              <p><b>Created:</b> {ticket.created_at}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    background: "#f4f7fb",
    minHeight: "100vh",
    padding: "40px"
  },
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 0 15px rgba(0,0,0,0.1)"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "30px"
  },
  input: {
    padding: "12px",
    fontSize: "16px",
    border: "1px solid #ccc",
    borderRadius: "8px"
  },
  textarea: {
    padding: "12px",
    fontSize: "16px",
    height: "120px",
    border: "1px solid #ccc",
    borderRadius: "8px"
  },
  button: {
    padding: "12px",
    fontSize: "16px",
    background: "#1d3557",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },
  card: {
    background: "#eef3ff",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px"
  }
};

export default App;
