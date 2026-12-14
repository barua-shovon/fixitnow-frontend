import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function PaymentSuccessPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center p-6">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="items-center">
          <CircleCheck className="mx-auto size-14 text-green-600" />
          <CardTitle className="text-2xl">Payment successful!</CardTitle>
          <CardDescription>
            Your booking is now confirmed. The technician will see it as paid.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          If the status still says &quot;Accepted&quot;, refresh your dashboard
          in a few seconds.
        </CardContent>
        <CardFooter className="justify-center gap-2">
          <Button asChild>
            <Link href="/dashboard/customer">Go to my bookings</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/service">Browse services</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}