import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Booking } from "@/lib/type";
import { Badge } from "@/components/ui/badge";
import { getBookings } from "../../customer/_actions/getBookings";
import { PayButton } from "../../customer/_components/PayButton";

export async function TableDemo() {
  const Bookings = await getBookings();

  const statusMap = {
    REQUESTED: {
      label: "Requested",
      className: "bg-yellow-100 text-yellow-700",
    },
    ACCEPTED: {
      label: "Accepted",
      className: "bg-blue-100 text-blue-700",
    },
    DECLINED: {
      label: "Declined",
      className: "bg-red-100 text-red-700",
    },
    PAID: {
      label: "Paid",
      className: "bg-purple-100 text-purple-700",
    },
    IN_PROGRESS: {
      label: "In Progress",
      className: "bg-green-100 text-green-700",
    },
    COMPLETED: {
      label: "Completed",
      className: "bg-gray-100 text-gray-700",
    },
    CANCELLED: {
      label: "Cancelled",
      className: "bg-red-200 text-red-900",
    },
  };

  // const payment = await payNow(Bookings.)

  return (
    <Table>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Service</TableHead>
          <TableHead>Date & time</TableHead>
          <TableHead>Price</TableHead>
          <TableHead className="">Status</TableHead>
          <TableHead className="">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Bookings?.map((booking: Booking) => (
          <TableRow key={booking.id}>
            <TableCell>{booking.slot.startTime}</TableCell>
            <TableCell className="font-medium">
              {booking.service.title}
            </TableCell>
            <TableCell>{booking.slot.startTime}</TableCell>
            <TableCell>{booking.service.price}</TableCell>

            <TableCell>
              <Badge className={`text ${statusMap[booking.status].className}`}>
                {statusMap[booking.status].label}
              </Badge>
            </TableCell>
            <TableCell>
              {booking.status == "ACCEPTED" && (
                <PayButton bookingId={booking.id} />
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
