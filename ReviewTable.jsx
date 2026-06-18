export default function ReviewTable() {
  const reviews = [
    {
      name: "John",
      rating: "⭐⭐⭐⭐⭐",
      review: "Excellent service and support.",
    },
    {
      name: "Sarah",
      rating: "⭐⭐",
      review: "Delivery was delayed.",
    },
    {
      name: "Mike",
      rating: "⭐⭐⭐⭐",
      review: "Good experience overall.",
    },
    {
      name: "Emma",
      rating: "⭐⭐⭐⭐⭐",
      review: "Loved the product quality.",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="text-xl font-semibold mb-4">
        Recent Reviews
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3">
                Customer
              </th>
              <th className="text-left py-3">
                Rating
              </th>
              <th className="text-left py-3">
                Review
              </th>
            </tr>
          </thead>

          <tbody>
            {reviews.map((review, index) => (
              <tr
                key={index}
                className="border-b"
              >
                <td className="py-3">
                  {review.name}
                </td>

                <td className="py-3">
                  {review.rating}
                </td>

                <td className="py-3">
                  {review.review}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}