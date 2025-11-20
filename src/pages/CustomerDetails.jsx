import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";

export default function CustomerDetails() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const response = await axios.get(`http://localhost:3008/customers/${id}`);
        if (response.status === 200) setCustomer(response.data);
      } catch (err) {
        setError("Failed to fetch customer data.");
        console.log(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCustomer();
  }, [id]);

  if (loading)
    return <p className="text-center mt-6 text-gray-500 dark:text-gray-400">Loading customer...</p>;
  if (error)
    return <p className="text-center mt-6 text-red-500">{error}</p>;
  if (!customer)
    return <p className="text-center mt-6 text-gray-500 dark:text-gray-400">Customer not found</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {customer.firstName} {customer.lastName}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Customer ID: {customer.id}</p>
        </div>
        <div className="flex gap-2">
          <Link to={`/edit-customer/${id}`}>
            <button className="px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-slate-700 transition">
              Edit
            </button>
          </Link>
          <Link to={`/delete-customer/${id}`}>
            <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-500 transition">
              Delete
            </button>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left / Main */}
        <div className="md:col-span-2 space-y-4">
          <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow">
            <h3 className="font-semibold text-lg mb-2">Overview</h3>
            <p className="text-gray-700 dark:text-gray-200"><span className="font-medium">Full Name:</span> {customer.firstName} {customer.lastName}</p>
            <p className="text-gray-700 dark:text-gray-200"><span className="font-medium">Email:</span> {customer.email}</p>
            <p className="text-gray-700 dark:text-gray-200"><span className="font-medium">Phone:</span> {customer.phone}</p>
            <p className="text-gray-700 dark:text-gray-200"><span className="font-medium">Company:</span> {customer.company || "N/A"}</p>
          </section>

          <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow">
            <h3 className="font-semibold text-lg mb-2">Activity Timeline</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">No recent activity yet.</p>
          </section>
        </div>

        {/* Right / Sidebar */}
        <aside className="space-y-4">
          <section className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow flex flex-col gap-2">
            <h4 className="font-medium">Status</h4>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold text-white w-max ${customer.status === "Active" ? "bg-green-500" : "bg-red-500"}`}>
              {customer.status || "Active"}
            </span>
          </section>

          <section className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow">
            <h4 className="font-medium mb-1">Notes</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">{customer.notes || "VIP customer"}</p>
          </section>
        </aside>
      </div>

      {/* Footer / Back Link */}
      <div>
        <Link to="/customers" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
          ← Back to customers
        </Link>
      </div>
    </div>
  );
}
