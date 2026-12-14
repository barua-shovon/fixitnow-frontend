import Link from "next/link";
import { CircleX } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function PaymentCancelPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center p-6">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="items-center">
          <CircleX className="mx-auto size-14 text-red-600" />
          <CardTitle className="text-2xl">Payment cancelled</CardTitle>
          <CardDescription>
            You haven&apos;t been charged.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Your booking is still saved. You can pay anytime from your dashboard.
        </CardContent>
        <CardFooter className="justify-center">
          <Button asChild>
            <Link href="/dashboard/customer">Back to my bookings</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}