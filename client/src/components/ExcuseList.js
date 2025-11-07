import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const ExcuseList = () => {
  const [excuses, setExcuses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/excuses")
      .then((res) => setExcuses(res.data))
      .catch((err) => console.log("Error:", err));
  }, []);

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:5000/api/excuses/${id}`)
      .then(() => setExcuses(excuses.filter((excuse) => excuse._id !== id)))
      .catch((err) => console.log("Error deleting excuse:", err));
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-center mb-6">All Excuses</h2>

      <button
        onClick={() => navigate("/")}
        className="mb-6 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg"
      >
        Back
      </button>

      {excuses.length === 0 ? (
        <p className="text-center text-gray-600">No excuses yet.</p>
      ) : (
        <div className="space-y-4">
          {excuses.map((excuse) => (
            <div key={excuse._id} className="p-4 border rounded-lg shadow-md">
              <h3 className="text-xl font-semibold">{excuse.reason}</h3>
              <p><strong>Category:</strong> {excuse.category}</p>
              <p><strong>Rating:</strong> {excuse.rating}</p>
              <p><strong>Notes:</strong> {excuse.notes}</p>

              <div className="flex justify-between mt-4">
                <Link
                  to={`/edit/${excuse._id}`}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-4 rounded-lg"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(excuse._id)}
                  className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExcuseList;
