import { useState, useEffect } from "react";
import axios from "axios";
import { supabase } from "../lib/supabase";
import Sidebar from "../components/Sidebar";

function Profile() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session) {
        const response = await axios.get("http://localhost:5000/api/auth/profile", {
          headers: { Authorization: `Bearer ${session.access_token}` }
        });
        
        const user = response.data;
        setEmail(user.email);
        setFirstName(user.firstName || "");
        setLastName(user.lastName || "");
        setPhone(user.phone || "");
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage("");

    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      await axios.put(
        "http://localhost:5000/api/auth/profile",
        { firstName, lastName, phone },
        { headers: { Authorization: `Bearer ${session.access_token}` } }
      );
      
      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-8">My Profile</h1>

        {message && (
          <div className={`p-3 rounded mb-4 max-w-xl ${
            message.includes("success") ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
          }`}>
            {message}
          </div>
        )}

        <div className="bg-white p-8 rounded-xl shadow max-w-xl">
          <label className="block text-sm font-medium mb-1">First Name</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="border p-3 w-full rounded mb-4"
          />

          <label className="block text-sm font-medium mb-1">Last Name</label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="border p-3 w-full rounded mb-4"
          />

          <label className="block text-sm font-medium mb-1">Phone Number</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="border p-3 w-full rounded mb-4"
          />

          <label className="block text-sm font-medium mb-1">Email Address</label>
          <input
            type="email"
            value={email}
            disabled
            className="border p-3 w-full rounded mb-6 bg-gray-100"
          />

          <button
            onClick={handleSave}
            disabled={loading}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg disabled:bg-gray-400"
          >
            {loading ? "Saving..." : "Save Profile"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
