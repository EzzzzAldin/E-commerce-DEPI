function SignUpForm() {
  // L4 => View
  return (
    <section className="signup-form max-w-page mx-auto px-4 py-16">
      <div className="mx-auto w-full max-w-2xl">
        <div className="flex justify-end">
          <a
            href="#"
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m11 6-6 6 6 6" />
            </svg>
            Back to the website
          </a>
        </div>

        <h1 className="mt-8 text-2xl font-bold text-gray-800">Sign up</h1>

        <form noValidate className="mt-8 flex flex-col gap-6">
          <div>
            <label htmlFor="signup-name" className="text-sm text-gray-600">
              Name <span className="text-red-off">*</span>
            </label>
            <input
              id="signup-name"
              name="name"
              type="text"
              placeholder="Full name"
              className="mt-2 w-full rounded-md border border-gray-300 bg-white px-3 py-3 text-sm text-gray-800 placeholder:text-gray-400"
            />
          </div>

          <div>
            <label htmlFor="signup-email" className="text-sm text-gray-600">
              Email <span className="text-red-off">*</span>
            </label>
            <div className="mt-2 flex items-center rounded-md border border-gray-300 bg-white">
              <input
                id="signup-email"
                name="email"
                type="email"
                placeholder="Email address"
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-gray-800 placeholder:text-gray-400"
              />
              <span aria-hidden="true" className="pr-3 text-base text-gray-400">
                @
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="signup-password" className="text-sm text-gray-600">
              Password <span className="text-red-off">*</span>
            </label>
            <div className="mt-2 flex items-center rounded-md border border-gray-300 bg-white">
              <input
                id="signup-password"
                name="password"
                type="password"
                placeholder="password"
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
          </div>

          <label
            htmlFor="signup-terms"
            className="flex items-start gap-3 text-sm text-gray-600"
          >
            <input
              id="signup-terms"
              type="checkbox"
              className="mt-1 size-4 shrink-0"
            />
            <span>
              Terms and conditions agreement should start with an introduction
              that lets users know they&apos;re reading a terms and conditions
              agreement
            </span>
          </label>

          <button
            type="button"
            className="w-full rounded-md bg-neutral-300 py-4 text-sm font-bold text-white"
          >
            SIGN UP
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
            Sign up by google
          </button>
        </form>
      </div>
    </section>
  );
}

export default SignUpForm;
