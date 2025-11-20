export default function InputField({ label, register, error, type = "text", placeholder }) {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 dark:text-gray-200 font-medium mb-1">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        {...register}
        className="
          w-full px-3 py-2 rounded-lg border
          text-gray-900 placeholder-gray-500
          bg-white border-gray-300
          focus:outline-none focus:ring-2 focus:ring-indigo-500

          dark:bg-gray-800 dark:border-gray-700
          dark:text-white dark:placeholder-gray-400
        "
      />

      {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
    </div>
  );
}
