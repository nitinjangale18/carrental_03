import React, { useEffect, useState } from "react";
import { getAllCustomers } from "../services/userService";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const data = await getAllCustomers();
        setCustomers(data);
      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg">Loading customers...</p>
      </div>
    );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold mb-6 text-gray-800">
        Customers List
      </h1>

      {customers.length === 0 ? (
        <p className="text-gray-500 text-lg">No customers found.</p>
      ) : (
        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="min-w-full bg-white rounded-lg">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="text-left px-6 py-3 uppercase font-semibold text-sm">
                  ID
                </th>
                <th className="text-left px-6 py-3 uppercase font-semibold text-sm">
                  Name
                </th>
                <th className="text-left px-6 py-3 uppercase font-semibold text-sm">
                  Email
                </th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c, idx) => (
                <tr
                  key={c.id}
                  className={`${
                    idx % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-blue-100 transition-colors duration-200`}
                >
                  <td className="px-6 py-4 text-gray-700">{c.id}</td>
                  <td className="px-6 py-4 text-gray-700">{c.name}</td>
                  <td className="px-6 py-4 text-gray-700">{c.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Customers;
