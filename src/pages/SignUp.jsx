import { ROUTE_PATHS } from "../routes";
import { useNavigate, Link } from "react-router";
import { useForm } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";
import { signUp } from "../services/authService";

const SignUp = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
    getValues,
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const signUpData = {
      email: data.email,
      name: data.name,
      password: data.password,
    };
    console.log(signUpData);

    try {
      const response = await signUp(signUpData);
      toast.success('Registrado correctamente')
      navigate(ROUTE_PATHS.HOME)
    } catch (error) {
      console.log(error.response);
      const errors = error.response.data;

      Object.keys(errors).forEach((field) => {
        setError(field, {
          type: "server",
          message: errors[field],
        });
      });
    }
  };

  return (
    <div className="flex flex-1 flex items-center justify-center bg-gray-100 px-4">
      <div>
        <Toaster position="top-center" reverseOrder={false} />
      </div>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Logo / Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-800">Zenvy</h1>
          <p className="text-gray-500 text-sm mt-2">
            Bienvenido, toma unos segundos para registrarte
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email */}
          <div>
            <label className="text-sm text-gray-600">Correo</label>
            <input
              {...register("email", { required: "El email es necesario" })}
              type="email"
              name="email"
              placeholder="you@example.com"
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          {/* name */}
          <div>
            <label className="text-sm text-gray-600">Nombre</label>
            <input
              {...register("name", { required: "El email es necesario" })}
              type="text"
              name="name"
              placeholder="userexample"
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-600">Contraseña</label>
            <input
              {...register("password", { required: true })}
              type="password"
              name="password"
              placeholder="••••••••"
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
            {errors.password && (
              <span className="text-red-700">{errors.password.message}</span>
            )}
          </div>

          {/* confirm password */}
          <div>
            <label className="text-sm text-gray-600">Cofirmar Contraseña</label>
            <input
              {...register("confirm_password", {
                required: "confirma tu contraseña",
                validate: (value) =>
                  value === getValues("password") ||
                  "Las contraseñas no coinciden*",
              })}
              type="password"
              name="confirm_password"
              placeholder="••••••••"
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          <div className="flex justify-center">
            {errors.confirm_password && (
              <span className="text-red-700">
                {errors.confirm_password.message}
              </span>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-emerald-600 text-white py-2 rounded-xl hover:bg-emerald-700 transition cursor-pointer"
          >
            Registrarse
          </button>
        </form>

        {/* Extra */}
        <div className="text-center mt-6 text-sm text-gray-500">
          Ya tienes una cuenta?{" "}
          <Link
            to={ROUTE_PATHS.LOGIN}
            className="text-black font-medium cursor-pointer hover:underline"
          >
            Iniciar Sesión
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
