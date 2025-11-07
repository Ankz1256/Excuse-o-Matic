

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const ExcuseForm = () => {
  const [reason, setReason] = useState("");
  const [category, setCategory] = useState("");
  const [rating, setRating] = useState(1);
  const [notes, setNotes] = useState("");
  const { id } = useParams(); // Get the id from the URL if editing
  const navigate = useNavigate(); // Use navigate for redirection

  useEffect(() => {
    if (id) {
      // Fetch the existing excuse if we're editing
      axios
        .get(`http://localhost:5000/api/excuses/${id}`)
        .then((response) => {
          const { reason, category, rating, notes } = response.data;
          setReason(reason);
          setCategory(category);
          setRating(rating);
          setNotes(notes);
        })
        .catch((error) => console.log("Error fetching excuse:", error));
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newExcuse = { reason, category, rating, notes };

    if (id) {
      // If an id is present, we are updating the excuse
      axios
        .put(`http://localhost:5000/api/excuses/${id}`, newExcuse)
        .then(() => {
          alert("Excuse updated successfully!");
          navigate("/"); // Redirect to the homepage after updating
        })
        .catch((error) => console.log("Error updating excuse:", error));
    } else {
      // If no id, we are creating a new excuse
      axios
        .post("http://localhost:5000/api/excuses", newExcuse)
        .then(() => {
          alert("Excuse added successfully!");
          navigate("/"); // Redirect to the homepage after adding
        })
        .catch((error) => console.log("Error adding excuse:", error));
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white shadow-xl rounded-lg">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
        {id ? "Edit Excuse" : "Add a New Excuse"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="reason" className="block text-lg font-semibold text-gray-700 mb-2">
            Reason
          </label>
          <input
            type="text"
            id="reason"
            placeholder="What happened?"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-lg font-semibold text-gray-700 mb-2">
            Category
          </label>
          <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              >
              <option value="">Select a category</option>
              <option value="Family">Family</option>
              <option value="Office">Office</option>
              <option value="Children">Children</option>
              <option value="College">College</option>
              <option value="Party">Party</option>
              <option value="Funny">Funny</option>
              <option value="Unbelievable">Unbelievable</option>
              <option value="Developers">Developers</option>
              <option value="Gaming">Gaming</option>
              <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="rating" className="block text-lg font-semibold text-gray-700 mb-2">
            Rating (1-10)
          </label>
          <input
            type="number"
            id="rating"
            placeholder="Rate your excuse"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            min="1"
            max="10"
            required
          />
        </div>

        <div>
          <label htmlFor="notes" className="block text-lg font-semibold text-gray-700 mb-2">
            Notes (Optional)
          </label>
          <textarea
            id="notes"
            placeholder="Add a backstory..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {id ? "Update Excuse" : "Add Excuse"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExcuseForm;
