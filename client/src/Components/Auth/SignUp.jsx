import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { AuthContexts } from "../contexts/AuthContext";
import { useNotification } from "../contexts/NotificationContext";

function SignUp() {

  const { setUser } = AuthContexts();
  const { addNotification } = useNotification();

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    dob: {
      day: "1",
      month: "January",
      year: "2000"
    },
    gender: ""
  });

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const years = Array.from({ length: 2025 - 1954 + 1 }, (_, i) => 1954 + i);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long");
      setLoading(false);
      return;
    }

    try {
      const userData = {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        dateOfBirth: new Date(
          parseInt(formData.dob.year),
          months.indexOf(formData.dob.month),
          parseInt(formData.dob.day)
        ).toISOString(),
        gender: formData.gender
      };

      const response = await axios.post(
        "/api/v1/user/register",
        userData,
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" }
        }
      );

      setUser(response.data.user);
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }
      if (response.data.user) {
        navigate("/");
        addNotification("Registration successful!", "success");
      } else {
        addNotification("Registration failed", "error");
        setError(response.data.message || "Registration failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="p-3 flex flex-col justify-center items-center bg-gray-50 min-h-screen">
      <h1 className="font-bold text-blue-700 text-5xl mb-4">facebook</h1>

      <form onSubmit={handleSubmit} className="w-full max-w-lg shadow-2xl bg-white rounded-xl">
        <div className="flex flex-col items-center border-b p-4">
          <h1 className="font-bold text-3xl">Create a new account</h1>
          <h2 className="text-gray-600">It's quick and easy.</h2>
        </div>

        {error && (
          <div className="px-4 py-2 text-red-500 text-center">
            {error}
          </div>
        )}

        <div className="flex p-4">
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Full Name"
            required
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-700"
          />
        </div>

        <div className="px-4 mb-3">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Mobile number or email"
            required
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-700"
          />
        </div>

        <div className="px-4 mb-3">
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="New password"
            required
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-700"
          />
        </div>

        <div className="px-4 mb-3">
          <label className="text-sm text-gray-600 block mb-1">Date of birth</label>
          <div className="flex gap-3">
            <select
              name="dob.day"
              value={formData.dob.day}
              onChange={handleChange}
              className="w-1/3 border rounded p-2 outline-none"
            >
              {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
            <select
              name="dob.month"
              value={formData.dob.month}
              onChange={handleChange}
              className="w-1/3 border rounded p-2 outline-none"
            >
              {months.map(month => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>
            <select
              name="dob.year"
              value={formData.dob.year}
              onChange={handleChange}
              className="w-1/3 border rounded p-2 outline-none"
            >
              {years.reverse().map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="px-4 mb-4">
          <label className="text-sm text-gray-600 block mb-1">Gender</label>
          <div className="flex gap-4">
            {["Female", "Male", "Custom"].map(option => (
              <label key={option} className="flex-1 border rounded p-2 flex justify-between items-center cursor-pointer">
                <span>{option}</span>
                <input
                  type="radio"
                  name="gender"
                  value={option}
                  checked={formData.gender === option}
                  onChange={handleChange}
                  required
                />
              </label>
            ))}
          </div>
        </div>

        <div className="px-4 mb-3 text-xs text-gray-600">
          <p className="mb-2">
            People who use our service may have uploaded your contact
            information to Facebook. <a href="#" className="text-blue-700 hover:underline">Learn more</a>.
          </p>
          <p>
            By clicking Sign Up, you agree to our Terms, Privacy Policy and
            Cookies Policy. You may receive SMS notifications from us and can opt out at any time.
          </p>
        </div>

        <div className="flex justify-center py-4 border-t">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#42B72A] px-6 py-3 text-lg text-white font-semibold rounded-md hover:bg-green-600 transition"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </div>

        <div className="text-center py-3">
          <a href="#" className="text-blue-700 font-medium hover:underline" onClick={() => navigate("/login")}>
            Already have an account?
          </a>
        </div>
      </form>
    </section>
  );
}

export default SignUp;
