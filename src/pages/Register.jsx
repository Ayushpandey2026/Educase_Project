import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/account");
  };

  return (
    <div className="p-6 flex flex-col justify-center h-full">
      <h1 className="text-xl font-bold mb-2">Create your PopX account</h1>
      <form className="space-y-6">
  <div className="relative">
    <label
      htmlFor="fullName"
      className="absolute -top-2 left-3 bg-white px-1 text-sm text-purple-600 font-medium"
    >
      Full Name*
    </label>
    <input
      type="text"
      id="fullName"
      className="w-full border border-gray-300 rounded-md px-3 py-3 focus:border-purple-600 outline-none"
    />
  </div>

  <div className="relative">
    <label
      htmlFor="phone"
      className="absolute -top-2 left-3 bg-white px-1 text-sm text-purple-600 font-medium"
    >
      Phone Number*
    </label>
    <input
      type="text"
      id="phone"
      className="w-full border border-gray-300 rounded-md px-3 py-3 focus:border-purple-600 outline-none"
    />
  </div>

  <div className="relative">
    <label
      htmlFor="email"
      className="absolute -top-2 left-3 bg-white px-1 text-sm text-purple-600 font-medium"
    >
      Email Address*
    </label>
    <input
      type="email"
      id="email"
      className="w-full border border-gray-300 rounded-md px-3 py-3 focus:border-purple-600 outline-none"
    />
  </div>

  <div className="relative">
    <label
      htmlFor="password"
      className="absolute -top-2 left-3 bg-white px-1 text-sm text-purple-600 font-medium"
    >
      Password*
    </label>
    <input
      type="password"
      id="password"
      className="w-full border border-gray-300 rounded-md px-3 py-3 focus:border-purple-600 outline-none"
    />
  </div>

  <div className="relative">
    <label
      htmlFor="company"
      className="absolute -top-2 left-3 bg-white px-1 text-sm text-purple-600 font-medium"
    >
      Company Name
    </label>
    <input
      type="text"
      id="company"
      className="w-full border border-gray-300 rounded-md px-3 py-3 focus:border-purple-600 outline-none"
    />
  </div>

  <div className="relative">
    <p className="text-sm font-medium text-purple-600 mb-2">Are you an Agency?*</p>
    <div className="flex gap-6 text-sm ">
      <label className="flex items-center gap-2 ">
        <input type="radio" name="agency" value="yes" className="cursor-pointer" /> Yes
      </label>
      <label className="flex items-center gap-2">
        <input type="radio" name="agency" value="no"  className="cursor-pointer"/> No
      </label>
    </div>
  </div>

  <button
  type="submit"
  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 rounded-md font-medium hover:shadow-lg transition cursor-pointer"
>
  Create Account
</button>

</form>

    </div>
  );
}
