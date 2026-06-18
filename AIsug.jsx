export default function AISuggestions() {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="text-xl font-semibold mb-4">
        AI Suggestions
      </h3>

      <div className="space-y-4">
        <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
          Customers frequently mention
          delivery delays.
        </div>

        <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
          Positive feedback on product
          quality increased this month.
        </div>

        <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
          Recommend proactive order
          tracking notifications.
        </div>
      </div>
    </div>
  );
}