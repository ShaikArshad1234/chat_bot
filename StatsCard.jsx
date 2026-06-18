export default function StatsCard({
  title,
  value,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h4 className="text-slate-500 text-sm">
        {title}
      </h4>

      <h2 className="text-3xl font-bold mt-2">
        {value}
      </h2>
    </div>
  );
}