"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ReviewCardProps } from "@/lib/type";

const ReviewCard = ({
  name,
  comment,
  subtitle = "Verified customer",
}: ReviewCardProps) => {
  //

  return (
    <Card className="rounded-2xl">
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar className="size-12 border">
              <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold leading-tight">{name}</p>
              <p className="text-sm text-muted-foreground">{subtitle}</p>
            </div>
          </div>
        </div>

        <p className={`text-sm leading-relaxed  line-clamp-3}`}>{comment}</p>
      </CardContent>
    </Card>
  );
};

export default ReviewCard;
