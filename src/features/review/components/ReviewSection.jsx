import ReviewItem from "./ReviewItem";

export default function ReviewSection({ title, items }) {
  return (
    <section className="flex flex-col gap-3  ">
      <div className=" flex items-center justify-between">
        <h3 className="font-[400]  text-[12px] font-gilroySemiBold uppercase  leading-[16px] tracking-[3%] text-ReviwTi">
          {title}
        </h3>
      </div>

      <div className="grid gap-3  ">
        {items.map((item) => (
          <ReviewItem key={item.key} item={item} />
        ))}
      </div>
      <div className=" h-px w-full bg-QunMButtonT" />
    </section>
  );
}