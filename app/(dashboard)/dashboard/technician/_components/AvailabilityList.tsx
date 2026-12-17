import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BookingStatus,
  TechnicianAvailability,
  TechnicianBooking,
} from "@/lib/type";
import { getMyAvailability } from "../_actions/getMyAvailability";
import { Badge } from "@/components/ui/badge";
import { AddSlotForm } from "./AddSlotForm";

type StatusAction = {
  status: BookingStatus;
  label: string;
  variant?: "default" | "destructive" | "outline" | "secondary";
};

export async function AvailabilityTable() {
  const availabilities = await getMyAvailability();
  console.log(availabilities);

  return (
    <>
      <AddSlotForm />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="">Date</TableHead>
            <TableHead>Start Time</TableHead>
            <TableHead>End Time</TableHead>
            <TableHead className="">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {availabilities.map((availability: TechnicianAvailability) => (
            <TableRow key={availability.id}>
              <TableCell>{availability.date}</TableCell>
              <TableCell>{availability.startTime}</TableCell>
              <TableCell>{availability.endTime}</TableCell>
              <TableCell>
                {availability.isBooked ? (
                  <Badge className="bg-green-300 text-black">Booked</Badge>
                ) : (
                  <Badge className="bg-green-700 ">Free</Badge>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
