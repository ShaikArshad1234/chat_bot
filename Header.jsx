export default function Header() {
  return (
    <header className="flex justify-between items-center mb-8">
      <div>
        <h2 className="text-3xl font-bold">
          Review Intelligence Dashboard
        </h2>

        <p className="text-slate-500 mt-1">
          Monitor customer feedback and insights
        </p>
      </div>

      <div className="bg-white px-4 py-2 rounded-lg shadow">
        Admin
      </div>
    </header>
  );
}