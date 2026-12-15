import { useState, useEffect } from "react";
import { CheckCircle, XCircle, Loader2, User, MapPin, Briefcase } from "lucide-react";

const BACKEND_URL = import.meta.env.VITE_APP_BACKEND_URL;

export default function AdminVerifications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Ideally, you get this from your auth context/localStorage
  const token = localStorage.getItem("accessToken"); 

  const fetchApplications = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/professional-verification`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        // Only show pending applications
        setApplications(data.data.filter(app => app.status === "pending"));
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Failed to fetch applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleAccept = async (id) => {
    if (!window.confirm("Are you sure you want to accept this application?")) return;

    try {
      const res = await fetch(`${BACKEND_URL}/api/professional-verification/${id}/accept`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      
      if (data.success) {
        // Alert the admin with the generated password
        if (data.data.tempPassword) {
          alert(`SUCCESS!\n\nUser has been created.\nTemporary Password: ${data.data.tempPassword}\n\nPlease send this to the professional.`);
        } else {
          alert("SUCCESS! Existing user upgraded to professional.");
        }
        fetchApplications(); // Refresh list
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Error accepting application");
    }
  };

  const handleReject = async (id) => {
    const reason = window.prompt("Please enter the reason for rejection:");
    if (!reason) return; // Admin cancelled or left empty

    try {
      const res = await fetch(`${BACKEND_URL}/api/professional-verification/${id}/reject`, {
        method: "PATCH",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ reason })
      });
      const data = await res.json();
      
      if (data.success) {
        alert("Application rejected.");
        fetchApplications(); // Refresh list
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Error rejecting application");
    }
  };

  if (loading) return <div className="p-10 text-center"><Loader2 className="animate-spin mx-auto text-pink-600" size={32} /></div>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-display">Professional Applications</h1>
        <p className="text-muted text-sm">Review and verify new professionals applying to KaamLink.</p>
      </div>

      {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6">{error}</div>}

      {applications.length === 0 ? (
        <div className="text-center p-10 bg-white border border-line rounded-2xl">
          <p className="text-muted">No pending applications found.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {applications.map((app) => (
            <div key={app.id} className="bg-white border border-line p-6 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              
              <div className="space-y-2">
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <User size={16} className="text-pink-600" /> {app.full_name}
                </h3>
                <p className="text-sm text-muted flex items-center gap-2">
                  <MapPin size={14} /> City ID: {app.city_id} | 
                  <Briefcase size={14} /> Category ID: {app.category_id}
                </p>
                <p className="text-sm"><strong>Experience:</strong> {app.experience_years} years</p>
                <p className="text-sm text-ink/80 max-w-xl"><strong>Bio:</strong> {app.bio}</p>
                <p className="text-xs text-muted">Contact: {app.email} | {app.phone}</p>
              </div>

              <div className="flex gap-2 w-full md:w-auto">
                <button 
                  onClick={() => handleAccept(app.id)}
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-green-50 text-green-700 hover:bg-green-100 px-4 py-2 rounded-xl font-semibold text-sm transition-colors"
                >
                  <CheckCircle size={16} /> Accept
                </button>
                <button 
                  onClick={() => handleReject(app.id)}
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-red-50 text-red-700 hover:bg-red-100 px-4 py-2 rounded-xl font-semibold text-sm transition-colors"
                >
                  <XCircle size={16} /> Reject
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}