import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getAllCustomers = async () => {
      try {
        const response = await axios.get('http://localhost:3008/customers');
        if (response && response.status === 200) {
          setCustomers(response.data);
        }
      } catch (error) {
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };
    getAllCustomers();
  }, []);

  // Toggle status function
  const toggleStatus = async (id) => {
    const customer = customers.find(c => c.id === id);
    if (!customer) return;

    const newStatus = customer.status === 'Active' ? 'Inactive' : 'Active';

    try {
      // Update backend
      const response = await axios.patch(`http://localhost:3008/customers/${id}`, {
        status: newStatus
      });

      if (response && response.status === 200) {
        // Update local state
        setCustomers(customers.map(c => 
          c.id === id ? { ...c, status: newStatus } : c
        ));
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  if (loading) return <p className="text-center mt-6">Loading customers...</p>;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Customers</h1>
        <div className="flex items-center gap-2">
          <input placeholder="Search" className="px-3 py-2 border rounded" />
          <Link to="/create-customer">
            <button className="px-3 py-2 rounded bg-brand-500 text-white">Add</button>
          </Link>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 shadow rounded overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="border-b">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">FirstName</th>
              <th className="px-4 py-3">LastName</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => (
              <tr key={customer.id} className="border-b hover:bg-gray-50 dark:hover:bg-slate-700">
                <td className="px-4 py-3">{customer.id}</td>
                <td className="px-4 py-3">{customer.firstName}</td>
                <td className="px-4 py-3">{customer.lastName}</td>
                <td className="px-4 py-3">{customer.email}</td>
                <td className="px-4 py-3">{customer.phone}</td>
                <td className="px-4 py-3">{customer.company}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => toggleStatus(customer.id)}
                    className={`px-2 py-1 rounded text-sm font-medium ${
                      customer.status === 'Active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    } hover:opacity-80 transition`}
                  >
                    {customer.status}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <Link to={`/customers/${customer.id}`} className="text-sm text-blue-600 dark:text-sky-400">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
