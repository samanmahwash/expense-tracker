import { FiInbox } from "react-icons/fi";

const EmptyState = ({ title = "Nothing here yet", subtitle = "", action = null }) => (
  <div className="flex flex-col items-center justify-center text-center py-14 px-4 animate-in">
    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
      <FiInbox className="text-primary" size={28} />
    </div>
    <h3 className="font-semibold text-slate-700 dark:text-slate-200">{title}</h3>
    {subtitle && <p className="text-sm text-slate-400 mt-1 max-w-xs">{subtitle}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export default EmptyState;
