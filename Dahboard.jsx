import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatsCard from "../components/StatsCard";
import ReviewTable from "../components/ReviewTable";
import AISuggestions from "../components/AISuggestions";

export default function Dashboard() {
  const stats = [
    {
      title: "Total Reviews",
      value: "2,450",
    },
    {
      title: "Average Rating",
      value: "4.3 ⭐",
    },
    {
      title: "Negative Reviews",
      value: "120",
    },
    {
      title: "Resolved Issues",
      value: "95",
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 p-6">
        <Header />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
          {stats.map((stat) => (
            <StatsCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <ReviewTable />
          </div>

          <AISuggestions />
        </div>
      </main>
    </div>
  );
}