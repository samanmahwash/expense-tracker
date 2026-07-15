import { Link } from "react-router-dom";
import { FiHome } from "react-icons/fi";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-bgLight dark:bg-slate-900 px-4 text-center">
    <h1 className="text-7xl font-bold text-primary">404</h1>
    <p className="text-lg font-semibold mt-4">Page not found</p>
    <p className="text-sm text-slate-400 mt-2 max-w-sm">
      The page you're looking for doesn't exist or may have been moved.
    </p>
    <Link
      to="/dashboard"
      className="mt-6 inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-600 transition"
    >
      <FiHome size={16} />
      Back to Dashboard
    </Link>
  </div>
);

export default NotFound;
