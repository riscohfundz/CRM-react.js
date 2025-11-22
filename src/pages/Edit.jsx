import axios from "axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router";
import InputField from "../components/InputField";
import LogActivity from "../utils/LogActivity";

export default function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { firstName: "", lastName: "", email: "", phone: "" , company:""},
  });

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const response = await axios.get(`http://localhost:3008/customers/${id}`);
        reset(response.data);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchCustomer();
  }, [id, reset]);

  const currentUser = JSON.parse(localStorage.getItem("user"));

  const onSubmit = async (data) => {
    try {
      await axios.put(`http://localhost:3008/customers/${id}`, data);

      await LogActivity(
        currentUser.email,
         `Updated Customer ${data.firstName} ${data.lastName}`)
      navigate("/customers");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center p-4 sm:p-6 bg-gray-100 dark:bg-slate-900">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-lg bg-white dark:bg-slate-800 shadow-lg rounded-2xl p-6">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-900 dark:text-gray-100">Update Customer</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label="First Name" placeholder="First Name" register={register("firstName")} error={errors.firstName} />
          <InputField label="Last Name" placeholder="Last Name" register={register("lastName")} error={errors.lastName} />
          <InputField label="Email" placeholder="Email" register={register("email")} error={errors.email} type="email" />
          <InputField label="Phone" placeholder="Phone" register={register("phone")} error={errors.phone} />
          <InputField label="Company" placeholder="Company" register={register("company")} error={errors.company} />
        </div>

        <div className="mt-6 flex justify-end gap-4">
          <Link to="/customers">
            <button type="button" className="text-gray-900 dark:text-gray-100 font-semibold px-4 py-2 rounded-2xl border hover:bg-gray-100 dark:hover:bg-slate-700 transition">
              Cancel
            </button>
          </Link>
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-2xl font-semibold transition">
            Update
          </button>
        </div>
      </form>
    </div>
  );
}
