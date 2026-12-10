import { getTechnician } from "../_actions/getTechnician";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ReviewCard from "./ReviewsCard";
import { Review } from "@/lib/type";

export const TechnicianReviews = async ({ id }: { id: string }) => {
  const {result} = await getTechnician(id);

  const reviews: Review[] = result.data.services.flatMap(
    (service: { reviews: [Review] }) => service.reviews,
  );

  return (
    <div className="space-y-2">
      {reviews.map((rev: Review) => (
        <ReviewCard
          key={rev.id}
          name={"Customer"}
          rating={rev.rating}
          comment={rev.comment}
        />
      ))}
    </div>
  );
};

export default TechnicianReviews;
