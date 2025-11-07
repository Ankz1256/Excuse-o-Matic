import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const RandomExcuse = () => {
  const [excuse, setExcuse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  // Fetch a random excuse from Excuser API
  const fetchRandomExcuse = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://excuser-three.vercel.app/v1/excuse");
      const data = response.data[0];
      setExcuse({
        reason: data.excuse,
        category: data.category || "General",
        rating: Math.floor(Math.random() * 10) + 1,
        notes: "Random excuse fetched from Excuser API",
      });
    } catch (error) {
      console.error("Error fetching random excuse:", error);
    } finally {
      setLoading(false);
    }
  };

  // Save the random excuse to your backend (MongoDB)
  const handleSaveExcuse = async () => {
    if (!excuse) return;
    setSaving(true);
    try {
      await axios.post("http://localhost:5000/api/excuses", excuse);
      alert("Excuse saved successfully!");
    } catch (error) {
      console.error("Error saving excuse:", error);
      alert("Error saving excuse");
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    fetchRandomExcuse();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h2 className="text-3xl font-bold text-purple-700 mb-6">🎲 Random Excuse</h2>

      {loading ? (
        <p className="text-gray-600">Loading random excuse...</p>
      ) : excuse ? (
        <div className="bg-white shadow-md rounded-lg p-6 w-80 text-center">
          <p className="text-xl font-semibold mb-2">{excuse.reason}</p>
          <p><strong>Category:</strong> {excuse.category}</p>
          <p><strong>Rating:</strong> {excuse.rating}</p>
          <p><strong>Notes:</strong> {excuse.notes}</p>
        </div>
      ) : (
        <p className="text-gray-600">Couldn’t load excuse. Try again!</p>
      )}

      <div className="mt-8 flex flex-wrap justify-center space-x-3 space-y-3 sm:space-y-0">
        <button
          onClick={fetchRandomExcuse}
          className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg"
        >
          Fetch Another
        </button>

        <button
          onClick={handleSaveExcuse}
          disabled={saving}
          className={`${
            saving ? "bg-gray-400" : "bg-green-500 hover:bg-green-600"
          } text-white py-2 px-4 rounded-lg`}
        >
          {saving ? "Saving..." : "Save This Excuse"}
        </button>

        <button
          onClick={() => navigate("/")}
          className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default RandomExcuse;
