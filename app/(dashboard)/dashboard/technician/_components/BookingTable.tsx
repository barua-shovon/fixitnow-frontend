import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { BookingStatus, TechnicianBooking } from "@/lib/type";
import { Badge } from "@/components/ui/badge";
import { getTechnicianBookings } from "../_actions/getTechnicianBooking";
import { Button } from "@/components/ui/button";
import { StatusButton } from "./StatusButton";

type StatusAction = {
  status: BookingStatus;
  label: string;
  variant?: "default" | "destructive" | "outline" | "secondary";
};

export async function BookingTable() {
  // const Bookings = await getBookings();
  const bookings = await getTechnicianBookings();
  console.log(bookings);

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

  const technicianActions: Partial<Record<BookingStatus, StatusAction[]>> = {
    REQUESTED: [
      { status: "ACCEPTED", label: "Accept", variant: "outline" },
      { status: "DECLINED", label: "Decline", variant: "destructive" },
    ],
    PAID: [{ status: "IN_PROGRESS", label: "Start job", variant: "outline" }],
    IN_PROGRESS: [
      { status: "COMPLETED", label: "Mark completed", variant: "default" },
    ],
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Customer</TableHead>
          <TableHead className="w-[100px]">Service</TableHead>
          <TableHead>Date & time</TableHead>
          <TableHead className="">Status</TableHead>
          <TableHead className="">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {bookings?.map((booking: TechnicianBooking) => (
          <TableRow key={booking.id}>
            <TableCell>{booking.user.name}</TableCell>
            <TableCell className="font-medium">
              {booking.service.title}
            </TableCell>
            <TableCell>{booking.slot.startTime}</TableCell>
            <TableCell>
              <Badge className={` ${statusMap[booking.status].className}`}>
                {statusMap[booking.status].label}
              </Badge>
            </TableCell>
            <TableCell className="space-x-2">
              {(technicianActions[booking.status] ?? []).map((action) => (
                <StatusButton
                  bookingId={booking.id}
                  status={action.status}
                  key={action.status}
                  vari={action.variant}
                  label={action.label}
                ></StatusButton>
              ))}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
