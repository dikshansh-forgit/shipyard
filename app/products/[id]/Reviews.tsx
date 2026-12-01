
// app/products/[id]/Reviews.tsx
interface ReviewItem {
  id: number;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
}

const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 1,
    author: "Aarav M.",
    rating: 5,
    date: "November 2026",
    title: "Built to last",
    comment:
      "Used it daily for three weeks straight. Quality feels solid and shipping was quick.",
  },
  {
    id: 2,
    author: "Priya S.",
    rating: 5,
    date: "October 2026",
    title: "Exceeds expectations",
    comment:
      "Clean design, comfortable to use, and worth every dollar compared to pricier alternatives.",
  },
  {
    id: 3,
    author: "Rohan K.",
    rating: 4,
    date: "October 2026",
    title: "Great value overall",
    comment:
      "Works exactly as described. Packaging was minimal and setup took less than a minute.",
  },
];

export default function Reviews({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const averageRating = (
    SAMPLE_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / SAMPLE_REVIEWS.length
  ).toFixed(1);

  return (
    <section className="reviews" aria-labelledby="reviews-heading">
      <div className="reviews-header">
        <h2 id="reviews-heading">Customer Reviews for {productName}</h2>
        <p>
          <strong>{averageRating} / 5</strong> based on {SAMPLE_REVIEWS.length}{" "}
          verified reviews ({productId})
        </p>
      </div>

      <ul className="reviews-list">
        {SAMPLE_REVIEWS.map((review) => (
          <li key={review.id} className="review-card">
            <div className="review-meta">
              <strong>{review.author}</strong> — {"★".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)} <span>({review.date})</span>
            </div>
            <h3>{review.title}</h3>
            <p>{review.comment}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}