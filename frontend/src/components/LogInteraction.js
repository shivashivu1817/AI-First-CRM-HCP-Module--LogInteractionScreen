import React, { useState } from "react";

function LogInteraction() {
  const [input, setInput] = useState("");

  const [formData, setFormData] = useState({
    doctor: "",
    type: "",
    notes: "",
    followup: "",
  });

  const handleAI = async () => {
    const res = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();

    setFormData({
      doctor: data.doctor,
      type: data.type,
      notes: data.summary,
      followup: data.followup,
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Log Interaction (AI Assisted)</h2>

      {/* AI INPUT */}
      <textarea
        placeholder="Describe your interaction..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: "400px", height: "80px" }}
      />
      <br /><br />

      <button onClick={handleAI}>AI Assist</button>

      <hr />

      {/* FORM */}
      <div>
        <input
          placeholder="HCP Name"
          value={formData.doctor}
          onChange={(e) =>
            setFormData({ ...formData, doctor: e.target.value })
          }
        />
        <br /><br />

        <select
          value={formData.type}
          onChange={(e) =>
            setFormData({ ...formData, type: e.target.value })
          }
        >
          <option value="">Select Interaction Type</option>
          <option value="Meeting">Meeting</option>
          <option value="Call">Call</option>
          <option value="Email">Email</option>
        </select>

        <br /><br />

        <textarea
          placeholder="Notes"
          value={formData.notes}
          onChange={(e) =>
            setFormData({ ...formData, notes: e.target.value })
          }
        />

        <br /><br />

        <input
          placeholder="Follow-up"
          value={formData.followup}
          onChange={(e) =>
            setFormData({ ...formData, followup: e.target.value })
          }
        />

        <br /><br />

        <button>Submit</button>
      </div>
    </div>
  );
}

export default LogInteraction;