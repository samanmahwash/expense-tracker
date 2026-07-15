const colorMap = {
  primary: "bg-primary/10 text-primary",
  income: "bg-income/10 text-income",
  expense: "bg-expense/10 text-expense",
  slate: "bg-slate-500/10 text-slate-500",
};

const SummaryCard = ({ label, value, icon: Icon, tone = "primary", hint }) => (
  <div className="card animate-in flex items-start justify-between hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300">
    <div>
      <p className="text-sm text-slate-400">{label}</p>
      <p className="text-2xl font-bold mt-1">
        ${Number(value || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
      {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
    </div>
    <div className={`h-11 w-11 rounded-2xl flex items-center justify-center ${colorMap[tone]}`}>
      <Icon size={20} />
    </div>
  </div>
);

export default SummaryCard;
