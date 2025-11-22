import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import LogActivity from "../utils/LogActivity";

const DeleteCustomer = () => {
  const [customer, setCustomer] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch single customer
  useEffect(() => {
    const getSingleData = async () => {
      try {
        const response = await axios.get(`http://localhost:3008/customers/${id}`);
        setCustomer(response.data);
      } catch (error) {
        console.log(error.message);
      }
    };
    getSingleData();
  }, [id]);

  const currentUser = JSON.parse(localStorage.getItem("user"));

  // Handle delete
  const handleDeleteData = async () => {
    try {
      if (window.confirm("Are you sure you want to delete this customer?")) {
        await axios.delete(`http://localhost:3008/customers/${id}`);
        await LogActivity(
          currentUser.email,
           `Deleted Customer  with id:${id}`)
        navigate("/customers");
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  if (!customer) return <p className="text-center text-gray-500 mt-10">Loading...</p>;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-sm sm:max-w-md text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Delete Customer Data</h2>

        <div className="space-y-3 text-gray-700 text-left">
          <p><span className="font-semibold">First Name:</span> {customer.firstName}</p>
          <p><span className="font-semibold">Last Name:</span> {customer.lastName}</p>
          <p><span className="font-semibold">Email:</span> {customer.email}</p>
          <p><span className="font-semibold">Phone:</span> {customer.phone}</p>
          <p><span className="font-semibold">Company:</span> {customer.company || "-"}</p>
          <p>
            <span className="font-semibold">Status:</span> 
            <span className={`px-2 py-0.5 rounded text-white ml-2 ${
              customer.status === "Active" ? "bg-green-600" : "bg-red-600"
            }`}>
              {customer.status || "Active"}
            </span>
          </p>
          <p><span className="font-semibold">Notes:</span> {customer.notes || "-"}</p>
        </div>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => navigate("/customers")}
            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-md transition duration-200"
          >
            Cancel
          </button>

          <button
            onClick={handleDeleteData}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition duration-200"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteCustomer;
