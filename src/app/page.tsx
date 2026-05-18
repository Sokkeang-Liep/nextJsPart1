import BlogPage from "./blog/page";
import CardPage from "./card/page";
import { ProductCard } from "./product/page";

export default function Home() {
  return (
    <div>

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-6 gap-6">
        {[...Array(8)].map((_, index) => (
          <ProductCard key={index} />
        ))}
      </div>

      {/* BLOG SECTION */}
      <div className="px-6 py-10">
        <BlogPage />
      </div>

      {/* CARD SECTION */}
      <div className="px-6 py-10">
        <CardPage />
      </div>

    </div>
  );
}