
import { useEffect, useState } from "react";

function Leads() {
  const [leads, setLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [source, setSource] = useState("");
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [note, setNote] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [savedNotes, setSavedNotes] = useState([]);

  const totalLeads = leads.length;

  const newLeads = leads.filter(
    (lead) => lead.status === "new"
  ).length;

  const contactedLeads = leads.filter(
    (lead) => lead.status === "contacted"
  ).length;

  const convertedLeads = leads.filter(
    (lead) => lead.status === "converted"
  ).length;

  // Fetch all leads
  useEffect(() => {
    fetch("http://localhost:5000/api/leads", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((response) => response.json())
      .then((data) => setLeads(data))
      .catch((error) =>
        console.error("Error fetching leads:", error)
      );
  }, []);

  // Add Lead
  const handleAddLead = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/leads",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ name, email, source }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Lead added successfully!");

        setName("");
        setEmail("");
        setSource("");

        const updatedResponse = await fetch(
          "http://localhost:5000/api/leads",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        const updatedLeads = await updatedResponse.json();
        setLeads(updatedLeads);
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Unable to add lead");
    }
  };

  // Delete Lead
  const handleDeleteLead = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/leads/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setLeads((previousLeads) =>
          previousLeads.filter((lead) => lead.id !== id)
        );
        alert("Lead deleted successfully!");
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Unable to delete lead");
    }
  };

  // Update Lead Status
  const handleStatusChange = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/leads/${id}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setLeads((previousLeads) =>
          previousLeads.map((lead) =>
            lead.id === id ? { ...lead, status } : lead
          )
        );
        alert("Lead status updated successfully!");
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Unable to update lead status");
    }
  };

  // Add Note
  const handleAddNote = async (id) => {
    if (!note.trim()) {
      alert("Please enter a note");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/leads/${id}/notes`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            note,
            follow_up_date: followUpDate || null,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Note added successfully!");
        setNote("");
        setFollowUpDate("");
        await handleViewNotes(id);
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Unable to add note");
    }
  };

  // View Saved Notes
  const handleViewNotes = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/leads/${id}/notes`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setSavedNotes(data);
        setSelectedLeadId(id);
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Unable to fetch notes");
    }
  };

  return (
    <div className="leads-container">
      <h2>Lead Management</h2>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Leads</h3>
          <p>{totalLeads}</p>
        </div>

        <div className="dashboard-card">
          <h3>New Leads</h3>
          <p>{newLeads}</p>
        </div>

        <div className="dashboard-card">
          <h3>Contacted Leads</h3>
          <p>{contactedLeads}</p>
        </div>

        <div className="dashboard-card">
          <h3>Converted Leads</h3>
          <p>{convertedLeads}</p>
        </div>
      </div>

      <input
        type="text"
        placeholder="Search by name or email..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <form onSubmit={handleAddLead}>
        <input
          type="text"
          placeholder="Lead Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Lead Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Lead Source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        />

        <button type="submit">Add Lead</button>
      </form>

      {leads.length === 0 ? (
        <p>No leads available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Source</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {leads
              .filter(
                (lead) =>
                  lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  lead.email.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((lead) => (
                <tr key={lead.id}>
                  <td>{lead.name}</td>
                  <td>{lead.email}</td>
                  <td>{lead.source}</td>

                  <td>
                    <select
                      className={`status-${lead.status}`}
                      value={lead.status}
                      onChange={(e) =>
                        handleStatusChange(lead.id, e.target.value)
                      }
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="converted">Converted</option>
                    </select>
                  </td>

                  <td>
                    <button
                      type="button"
                      onClick={() => setSelectedLeadId(lead.id)}
                    >
                      Add Note
                    </button>

                    <button
                      type="button"
                      onClick={() => handleViewNotes(lead.id)}
                    >
                      View Notes
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteLead(lead.id)}
                    >
                      Delete
                    </button>

                    {selectedLeadId === lead.id && (
                      <div>
                        <textarea
                          placeholder="Enter note"
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                        />

                        <input
                          type="date"
                          value={followUpDate}
                          onChange={(e) => setFollowUpDate(e.target.value)}
                        />

                        <button
                          type="button"
                          onClick={() => handleAddNote(lead.id)}
                        >
                          Save Note
                        </button>

                        <h4>Saved Notes</h4>

                        {savedNotes.length === 0 ? (
                          <p>No notes available.</p>
                        ) : (
                          savedNotes.map((item) => (
                            <div key={item.id}>
                              <p>{item.note}</p>
                              <p>
                                Follow-up: {item.follow_up_date || "Not set"}
                              </p>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Leads;
