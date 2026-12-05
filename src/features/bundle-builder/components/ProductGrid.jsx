import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  if (!products.length) return <p className="w-full flex justify-center items-center p-12 text-center ">No products available in this step.</p>;

  return (
    <div className="grid grid-cols-1 gap-[10px] pt-1 min-[481px]:grid-cols-2 min-[1021px]:gap-[13px]">
  {products.map((product, index) => (
    <div
      key={product.id}
      className={
        products.length % 2 !== 0 && index === products.length - 1
          ? "min-[481px]:col-span-2 min-[481px]:w-1/2 min-[481px]:justify-self-center"
          : ""
      }
    >
      <ProductCard product={product} />
    </div>
  ))}
</div>
  );
}