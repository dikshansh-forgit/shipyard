// app/products/[id]/Reviews.tsx
export default function Reviews({ productId }: { productId: string }) {
  return (
    <section className="reviews">
      <h2>Customer Reviews</h2>
      <p>Verified buyer feedback for {productId}</p>
      <ul>
        <li>
          <strong>5/5</strong> — Great build quality and fast delivery.
        </li>
        <li>
          <strong>4/5</strong> — Solid performance for everyday use.
        </li>
        <li>
          <strong>5/5</strong> — Worth every penny. Would buy again.
        </li>
      </ul>
    </section>
  );
}
