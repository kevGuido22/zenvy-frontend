import { useState } from "react";
import { useForm } from "react-hook-form";
import { login } from "../services/authService";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate, Link } from "react-router";
import { ROUTE_PATHS } from '../routes/index';

const Login = () => {
  const { register, handleSubmit } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const response = await login(data);
      
      navigate(ROUTE_PATHS.HOME)
      
    } catch (error) {
      console.log("ERROR:", error.response);
      toast.error(error.response.data.message)
    }
  };

  return (
    <div className="flex flex-1 items-center justify-center px-4 mt-12">
      <div>
        <Toaster position="top-center" reverseOrder={false} />
      </div>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Logo / Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-800">Zenvy</h1>
          <p className="text-gray-500 text-sm mt-2">
            Welcome back, please login to your account
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email */}
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              {...register("email", { required: "El email es necesario" })}
              type="email"
              name="email"
              placeholder="you@example.com"
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-600">Password</label>
            <input
              {...register("password", { required: true })}
              type="password"
              name="password"
              placeholder="••••••••"
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-emerald-600 text-white py-2 rounded-xl hover:bg-emerald-700 transition cursor-pointer"
          >
            Iniciar Sesión
          </button>
        </form>

        {/* Extra */}
        <div className="text-center mt-6 text-sm text-gray-500">
          No tienes una cuenta?{" "}
          <Link
            to={ROUTE_PATHS.SIGNUP}
            className="text-black font-medium cursor-pointer hover:underline"
          >
            Regístrate
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
