import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import InputField from "../components/InputField";
import { useNavigate, Link } from "react-router";
import axios from "axios";
import LogActivity from "../utils/LogActivity";

const schema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required").min(6, "Minimum 6 characters"),
}).required();

export default function Login() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/users?email=${data.email}&password=${data.password}`
      );

      if (response.data.length > 0) {
        const user = response.data[0];
        localStorage.setItem("user", JSON.stringify(user));

        // Log Activity
        await LogActivity(user.email, "Logged in");
        console.log(user, "user");
        

        navigate("/dashboard");

      } else {
        alert("Invalid email or password");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="mt-6 max-w-md mx-auto bg-white dark:bg-slate-800 shadow rounded p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Login Account</h2>
      <hr />
      <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
        <InputField
          label="Email"
          placeholder="Email"
          register={register("email")}
          error={errors.email}
          type="text"
        />
        <InputField
          label="Password"
          placeholder="Password"
          register={register("password")}
          error={errors.password}
          type="password"
        />

        <button
          type="submit"
          className="w-full px-4 py-2 rounded bg-brand-500 text-white hover:bg-brand-600 bg-blue-800"
        >
          Login
        </button>

        <div className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
          Don't have an account?{" "}
          <Link to="/" className="text-indigo-600 hover:underline dark:text-indigo-400">    
            Sign Up
          </Link>
        </div>
      </form>
    </div>
  );
}
