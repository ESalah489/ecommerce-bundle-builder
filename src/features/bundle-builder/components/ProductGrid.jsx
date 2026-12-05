
import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  if (!products.length)
    return (
      <p className="flex w-full items-center justify-center p-12 text-center">
        No products available in this step.
      </p>
    );

  return (
    <div className="grid grid-cols-1 gap-[10px] pt-1  w-full  sm:grid-cols-1 md:grid-cols-4 md:gap-2 lg:grid-cols-2 lg:gap-[13px]">
      {products.map((product, index) => {
        const isLastOdd = products.length % 2 !== 0 && index === products.length - 1;
        return (
          <div
            key={product.id}
            className={
              isLastOdd
                ? "sm:max-md:col-span-1 sm:max-md:w-full sm:max-md:justify-self-center lg:col-span-2 lg:w-1/2 lg:justify-self-center"
                : ""
            }
          >
            <ProductCard product={product} />
          </div>
        );
      })}
    </div>
  );
}