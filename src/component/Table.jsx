import React from "react";

const Table = ({ info, onDelete, onEdit }) => {
  return (
    <div className="flex justify-center mt-5">
      <table className="border-collapse border w-3/4 text-center">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Gender</th>
            <th className="border p-2">Hobbies</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
         {!info && <div>No data </div>}
        <tbody>
           
          {info.map((m) => (
            <tr key={m.id}>
              <td className="border p-2">{m.name}</td>
              <td className="border p-2">{m.email}</td>
              <td className="border p-2">{m.phone}</td>
              <td className="border p-2">{m.gender}</td>
              <td className="border p-2">{m.hobbies.join(", ")}</td>

              <td className="border p-2 flex justify-center gap-3">
                <button
                  className="bg-amber-200 px-3 py-1"
                  onClick={() => onDelete(m.id)}
                >
                  Delete
                </button>

                <button
                  className="bg-amber-500 px-3 py-1"
                  onClick={() => onEdit(m.id)}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
