import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import { loginSchema } from "../../schemas/authSchemas";

function LoginForm() {
  // L1 => States & Global Data & Decalar Hooks
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });
  // L2 => Api Call
  // L3 => Handler
  const submitHandler = (data) => {
    // Success Case
    console.log("Submitted", data.email, data.password);
  };
  // L4 => View
  return (
    <section className="login-form max-w-page mx-auto px-4 py-16">
      <div className="mx-auto w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-800">Sign in</h1>

        <form
          noValidate
          onSubmit={handleSubmit(submitHandler)}
          className="mt-8 flex flex-col gap-6"
        >
          <div>
            <label htmlFor="login-email" className="text-sm text-gray-600">
              Email <span className="text-red-off">*</span>
            </label>
            <div
              className={`mt-2 flex items-center rounded-md border bg-white ${
                errors.email ? "border-red-off" : "border-gray-300"
              }`}
            >
              <input
                id="login-email"
                {...register("email")}
                name="email"
                type="email"
                placeholder="Email address"
                aria-invalid={errors.email ? "true" : undefined}
                aria-describedby={
                  errors.email ? "login-email-error" : undefined
                }
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-gray-800 placeholder:text-gray-400"
              />
              <span aria-hidden="true" className="pr-3 text-base text-gray-400">
                @
              </span>
            </div>
            {errors.email && (
              <p
                id="login-email-error"
                role="alert"
                className="mt-1 text-xs text-red-off"
              >
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="login-password" className="text-sm text-gray-600">
              Password <span className="text-red-off">*</span>
            </label>
            <div
              className={`mt-2 flex items-center rounded-md border bg-white ${
                errors.password ? "border-red-off" : "border-gray-300"
              }`}
            >
              <input
                id="login-password"
                {...register("password")}
                name="password"
                type="password"
                placeholder="password"
                aria-invalid={errors.password ? "true" : undefined}
                aria-describedby={
                  errors.password ? "login-password-error" : undefined
                }
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-gray-800 placeholder:text-gray-400"
              />
              <button
                type="button"
                aria-label="Show password"
                className="pr-3 text-gray-400"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5"
                  aria-hidden="true"
                >
                  <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>
            {errors.password && (
              <p
                id="login-password-error"
                role="alert"
                className="mt-1 text-xs text-red-off"
              >
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="login-remember"
              className="flex items-center gap-2 text-sm text-gray-800"
            >
              <input
                id="login-remember"
                type="checkbox"
                defaultChecked
                className="size-4"
              />
              Remember for 30 days
            </label>
            <a href="#" className="text-sm text-gray-600 hover:text-gray-800">
              Forgot password
            </a>
          </div>

          {errors.form && (
            <p role="alert" className="text-sm text-red-off">
              {errors.form}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-md bg-neutral-300 py-4 text-sm font-bold text-white"
          >
            SIGN IN
          </button>

          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-gray-300" aria-hidden="true" />
            <span className="text-sm text-gray-400">OR</span>
            <span className="h-px flex-1 bg-gray-300" aria-hidden="true" />
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-gray-800 py-4 text-sm font-bold text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="size-5"
              aria-hidden="true"
            >
              <path
                d="M12 11h9.5c.1.5.16 1.02.16 1.56C21.66 18.2 17.5 22 12 22a10 10 0 1 1 0-20c2.7 0 4.96 1 6.7 2.63l-2.73 2.73A6 6 0 1 0 12 18c2.76 0 4.6-1.55 4.97-3.7H12V11Z"
                fill="currentColor"
              />
            </svg>
            Sign in by google
          </button>
        </form>

        <Link
          to="/signup"
          className="mt-6 flex items-start gap-2 text-sm text-red-off"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-0.5 size-4 shrink-0"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5" />
            <path d="M12 16h.01" />
          </svg>
          Sign up to save $9 for free shipping with Ausff company through
          australian territory
        </Link>
      </div>
    </section>
  );
}

export default LoginForm;
