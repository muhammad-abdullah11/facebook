import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContexts } from "../contexts/AuthContext";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = AuthContexts();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    
    try {
      const result = await login(email, password);
      if (!result.success) {
        setError(result.error);
      }
    } catch (error) {
      setError("Login failed. Please try again.");
    }
  };

  return (
    <section className="flex flex-col md:flex-row justify-center items-center min-h-screen p-6">
      <div className="md:w-1/2 p-6 md:p-12">
        <h1 className="font-bold text-blue-700 text-5xl mb-4">facebook</h1>
        <p className="text-xl">
          Facebook helps you connect and share with the people in your life.
        </p>
      </div>

      <div className="w-full md:w-1/2 flex flex-col items-center">
        <div className="w-full max-w-md bg-white rounded-xl shadow-2xl">
          <form
            method="POST"
            onSubmit={handleLogin}
            className="w-full p-6 flex flex-col items-center"
          >
            <div className="w-full mb-3">
              <input
                type="text"
                required
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address or phone number"
                className="w-full p-3 rounded-md outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>
            <div className="w-full mb-3">
              <input
                type="password"
                required
                minLength="8"
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full p-3 rounded-md outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>
            {error && (
              <div className="w-full mb-3 text-red-500 text-center">
                {error}
              </div>
            )}
            <button
              type="submit"
              className="w-full bg-blue-700 text-white font-semibold py-3 rounded-md text-lg hover:bg-blue-800 transition"
            >
              Log In
            </button>

            <a
              href="#"
              className="text-blue-700 font-medium mt-3 hover:underline"
            >
              Forgotten password?
            </a>

          <div className="flex justify-center py-4 border-t">
            <button
              onClick={() => navigate("/signup")}
              className="bg-[#42B72A] px-6 py-3 text-lg text-white font-semibold rounded-md hover:bg-green-600 transition"
            >
              Create New Account
            </button>
          </div>
              </form>
        </div>

        <p className="mt-6 text-sm text-center">
          <a href="#" className="font-semibold hover:underline">
            Create a Page
          </a>{" "}
          for a celebrity, brand or business.
        </p>
      </div>
    </section>
  );
}

export default LoginPage;
