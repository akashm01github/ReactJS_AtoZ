import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { MyAuth } from "../context/AuthContext";

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20";

const RegisterPage = () => {
  const { registerData, setRegisterData, setLoggedInUser } = useContext(MyAuth);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const formSubmit = (data) => {
    const arr = [...registerData, data];
    setRegisterData(arr);
    localStorage.setItem("registeredUser", JSON.stringify(arr));

    setLoggedInUser(data);
    localStorage.setItem("loggedInUser", JSON.stringify(data));
    reset();
    navigate("/main")
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      {/* Left brand panel */}
      <aside className="hidden lg:flex flex-col justify-between bg-indigo-700 p-12 text-white">
        <div className="flex items-center gap-2 text-xl font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-indigo-700 font-bold">
            A
          </span>
          Acme
        </div>

        <div className="max-w-md">
          <h2 className="text-4xl font-semibold leading-tight">
            Create your account in under a minute.
          </h2>
          <p className="mt-4 text-indigo-100">
            Set up your workspace, invite your team and start your first project
            today.
          </p>
        </div>

        <p className="text-sm text-indigo-200">© 2026 Acme Inc.</p>
      </aside>

      {/* Right form panel */}
      <main className="flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-sm">
          <h1 className="text-3xl font-semibold text-slate-900">
            Create account
          </h1>
          <p className="mt-2 text-slate-500">
            Fill in the details below to get started.
          </p>

          <form onSubmit={handleSubmit(formSubmit)} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700"
              >
                Full name
              </label>
              <input
                {...register("name", { required: "User Name is Required" })}
                id="name"
                type="text"
                placeholder="Jane Doe"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700"
              >
                Email
              </label>
              <input
                {...register("email", { required: "User Name is Required" })}
                id="email"
                type="email"
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <input
                {...register("password", { required: "User Name is Required" })}
                id="password"
                type="text"
                placeholder="At least 8 characters"
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-700 px-4 py-2.5 font-medium text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
            >
              Create account
            </button>
          </form>

          {/* Bottom switch link */}
          <p className="mt-8 text-center text-sm text-slate-600 cursor-pointer">
            Already have an account?{" "}
            <a
              onClick={() => navigate("/")}
              className="font-medium text-indigo-700 hover:underline"
            >
              Log in
            </a>
          </p>
        </div>
      </main>
    </div>
  );
};

export default RegisterPage;
