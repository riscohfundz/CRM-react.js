import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import InputField from "../components/InputField";
import LogActivity from "../utils/LogActivity";

export default function CreateCustomer() {
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      status: "Active" // default status
    }
  });

  const currentUser = JSON.parse( localStorage.getItem("user"))
  const onSubmit = async (data) => {
    try {
      const newCustomer = { id: uuidv4(), ...data }; 
      const response = await axios.post("http://localhost:3008/customers", newCustomer);

      await LogActivity(
        currentUser.email,
         `Created Customer: ${newCustomer.firstName} ${newCustomer.lastName}`);
         
      if (response && response.status === 201) {
        navigate("/customers");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white dark:bg-slate-800 shadow-lg rounded-2xl p-6"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-gray-100">
          Create Customer Data
        </h2>

        <InputField label="First Name" placeholder="First Name" register={register("firstName")} error={errors.firstName} />
        <InputField label="Last Name" placeholder="Last Name" register={register("lastName")} error={errors.lastName} />
        <InputField label="Email" placeholder="Email" register={register("email")} error={errors.email} type="email" />
        <InputField label="Phone" placeholder="Phone Number" register={register("phone")} error={errors.phone} />
        <InputField label="Company" placeholder="Company Name" register={register("company")} error={errors.company} />

        {/* Optional: status toggle */}
        <div className="mt-4">
          <label className="block mb-1 text-gray-700 dark:text-gray-200">Status</label>
          <select {...register("status")} className="w-full px-3 py-2 border rounded bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100">
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="mt-6 flex justify-end gap-4">
          <button type="button" className="text-gray-700" onClick={() => navigate("/customers")}>
            Cancel
          </button>
          <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-500">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
