import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/account");
  };

  return (
    <div className="p-6 flex flex-col justify-center h-full">
      <h1 className="text-xl font-bold mb-2">Signin to your PopX account</h1>
      <p className="text-gray-500 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>
      <form onSubmit={handleLogin} className="flex flex-col gap-4 mt-6">
  <input
    type="email"
    placeholder="Enter email address"
    className="border rounded-md px-3 py-2 text-sm focus:outline-purple-500"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
  <input
    type="password"
    placeholder="Enter password"
    className="border rounded-md px-3 py-2 text-sm focus:outline-purple-500"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />
  <button
  type="submit"
  disabled={!email || !password}
  className={`py-2 rounded-md font-medium transition 
    ${email && password 
      ? "bg-purple-600 text-white hover:bg-purple-700 hover:shadow-md cursor-pointer"
      : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
>
  Login
</button>

</form>

      <p className="text-center mt-4 text-sm text-gray-500">
        Don’t have an account?{" "}
        <Link to="/register" className="text-purple-600 font-medium">
          Create Account
        </Link>
      </p>
    </div>
  );
}
