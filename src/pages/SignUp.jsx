import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import InputField from "../components/InputField";
import { useNavigate } from "react-router";
import axios from "axios";

// Validation schema
const schema = yup.object({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().required("Email is required").email("Enter a valid email"),
  password: yup.string().required("Password is required").min(6, "Minimum 6 characters"),
  company: yup.string().required("Company is required"),
  phone: yup.string().required("Phone is required"),
  notes: yup.string(),
  adminCode: yup.string(), // optional
}).required();

export default function Signup() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data) => {
    try {
      // Determine role
      const role = data.adminCode === "SECRET123" ? "admin" : "user";

      // Prepare user data
      const userData = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
        company: data.company,
        phone: data.phone,
        notes: data.notes || "",
        role
      };

      await axios.post("http://localhost:3008/users", userData);

      alert(`Signup successful as ${role}!`);
      navigate("/login");

    } catch (err) {
      console.error(err);
      alert("Signup failed. Try again.");
    }
  };

  return (
    <div className="mt-6 max-w-md mx-auto bg-white dark:bg-slate-800 shadow rounded p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        Create Account
      </h2>
      <hr />

      <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
        <InputField label="First Name" placeholder="First Name" register={register("firstName")} error={errors.firstName} />
        <InputField label="Last Name" placeholder="Last Name" register={register("lastName")} error={errors.lastName} />
        <InputField label="Email" placeholder="Email" register={register("email")} error={errors.email} type="email" />
        <InputField label="Password" placeholder="Password" register={register("password")} error={errors.password} type="password" />
        <InputField label="Company" placeholder="Company" register={register("company")} error={errors.company} />
        <InputField label="Phone" placeholder="Phone Number" register={register("phone")} error={errors.phone} />
        <InputField label="Notes" placeholder="Notes (optional)" register={register("notes")} error={errors.notes} />
        <InputField label="Admin Code" placeholder="Admin Code (optional)" register={register("adminCode")} error={errors.adminCode} />

        <button
          type="submit"
          className="w-full px-4 py-2 rounded bg-brand-500 text-white hover:bg-brand-600 bg-blue-950"
        >
          Sign Up
        </button>
        <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
         Already have an account?{" "}
        <span
          className="text-brand-500 hover:underline cursor-pointer text-amber-300"
          onClick={() => navigate("/login")}
        >
          Login
        </span>
      </div>
      </form>
    </div>
  );
}
