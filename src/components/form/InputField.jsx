import React from "react";

const InputField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  required = false,
  placeholder,
}) => {
  return (
    <div className="mb-4">
      
      {/* Label */}
      <label
        htmlFor={name}
        className="block text-sm font-medium text-white mb-2"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {/* Input */}
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-3 border rounded-lg bg-white text-black placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />

      {/* Error Message */}
      {error && (
        <p className="text-xs text-red-500 mt-1">{error}</p>
      )}

    </div>
  );
};

export default InputField;