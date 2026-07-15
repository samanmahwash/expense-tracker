import { FiAlertOctagon } from "react-icons/fi";

const ErrorPage = ({ message = "Something went wrong.", onRetry }) => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-bgLight dark:bg-slate-900 px-4 text-center">
    <div className="h-16 w-16 rounded-full bg-expense/10 flex items-center justify-center mb-4">
      <FiAlertOctagon className="text-expense" size={28} />
    </div>
    <h1 className="text-lg font-semibold">Oops! An error occurred</h1>
    <p className="text-sm text-slate-400 mt-2 max-w-sm">{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="mt-6 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-600 transition"
      >
        Try Again
      </button>
    )}
  </div>
);

export default ErrorPage;
