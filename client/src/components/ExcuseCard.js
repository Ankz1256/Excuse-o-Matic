

import React from 'react';
import { useHistory } from 'react-router-dom';

const ExcuseCard = ({ excuse, onDelete }) => {
  const history = useHistory();

  const handleEdit = () => {
    // Navigate to the Edit form with the current excuse data
    history.push(`/edit/${excuse._id}`);
  };

  return (
    <div className="p-4 border rounded-lg shadow-md">
      <h3 className="text-xl font-bold">{excuse.reason}</h3>
      <p><strong>Category:</strong> {excuse.category}</p>
      <p><strong>Rating:</strong> {excuse.rating}</p>
      <p><strong>Notes:</strong> {excuse.notes}</p>
      <div className="flex justify-between mt-4">
        <button
          onClick={handleEdit}
          className="bg-yellow-500 text-white py-2 px-4 rounded-lg hover:bg-yellow-600"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(excuse._id)}
          className="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ExcuseCard;
