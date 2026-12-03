import { SectionHeading } from "@/components/common/section-heading";
import { StarRating } from "@/components/common/star-rating";
import { Container } from "@/components/layout/container";
import { CUSTOMER_REVIEWS } from "@/data/homepage.data";

export function CustomerReviews() {
  return (
    <section className="py-16">
      <Container className="flex flex-col gap-8">
        <SectionHeading
          eyebrow="CLIENT NOTES"
          title="Loved Across Bangladesh"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between gap-6 rounded-[4px] border border-[#E2D5D8] bg-white p-8"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <StarRating rating={review.rating} mode="five-stars" />
                  <span className="text-[11px] font-medium leading-[14px] tracking-[0.5px] text-[#837377]">
                    {review.verifiedLabel}
                  </span>
                </div>

                <p className="text-[14px] font-normal leading-[22px] text-[#292426]">
                  {review.quote}
                </p>
              </div>

              <footer className="flex items-center justify-between gap-4 border-t border-[#E2D5D8] pt-3">
                <h3 className="text-[14px] font-medium leading-5 tracking-[0.1px] text-[#292426]">
                  {review.author}
                </h3>
                <span className="text-[12px] font-normal leading-[18px] tracking-[0.1px] text-[#514347]">
                  {review.location}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
