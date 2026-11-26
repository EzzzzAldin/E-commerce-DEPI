function CheckEmailModal({ email = "name@example.com" }) {
  // L4 => View
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="check-email-title"
        className="w-full max-w-lg rounded-lg bg-white p-6 text-center sm:p-10"
      >
        <div className="flex justify-end">
          <button
            type="button"
            aria-label="Close"
            className="text-gray-600 hover:text-gray-800"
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
              <path d="M6 6l12 12" />
              <path d="M18 6 6 18" />
            </svg>
          </button>
        </div>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mx-auto size-16 text-gray-800"
          aria-hidden="true"
        >
          <path d="M10 54 24 26l14 14-28 14Z" />
          <path d="M20 36l4 4M25 30l6 6M30 24l4 4" />
          <path d="M40 20c2-4 6-5 10-3" />
          <path d="M44 8v6M56 18h-6M52 34l4-4M32 10l2 5" />
          <circle cx="50" cy="10" r="1.5" />
          <circle cx="30" cy="18" r="1.5" />
        </svg>

        <h2
          id="check-email-title"
          className="mt-6 text-xl font-bold text-gray-800"
        >
          Check Your Email
        </h2>
        <p className="mt-3 text-base leading-7 text-gray-600">
          We have just sent you your new confirmation email to complete your
          registration to{" "}
          <span className="font-bold text-gray-800">{email}.</span>
        </p>
      </div>
    </div>
  );
}

export default CheckEmailModal;
