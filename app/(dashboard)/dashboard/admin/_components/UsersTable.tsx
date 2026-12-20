import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { BookingStatus, User } from "@/lib/type";
import { getAllUsers } from "../_actions/getAllUsers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserStatusButton } from "./UserStatusButton";

type StatusAction = {
  status: BookingStatus;
  label: string;
  variant?: "default" | "destructive" | "outline" | "secondary";
};

export async function UsersTable() {
  const users = await getAllUsers();
  console.log(users, "booking");

  const userStatusMap = {
    ACTIVE: {
      label: "Active",
      className: "bg-green-100 text-green-800 border-green-200",
    },
    BLOCKED: {
      label: "Blocked",
      className: "bg-red-100 text-red-800 border-red-200",
    },
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="">Name</TableHead>
          <TableHead className="">Email</TableHead>
          <TableHead>Role</TableHead>
          <TableHead className="">Status</TableHead>
          <TableHead className="">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users?.map((user: User) => (
          <TableRow key={user.id}>
            <TableCell>{user.name}</TableCell>
            <TableCell className="">{user.email}</TableCell>
            <TableCell className="">
              <Badge variant="outline">{user.role}</Badge>
            </TableCell>
            <TableCell>
              <Badge
                className={userStatusMap[user.activeStatus].className}
                variant="outline"
              >
                {userStatusMap[user.activeStatus].label}
              </Badge>
            </TableCell>
            <TableCell className="">
              {user.role === "ADMIN" ? (
                <span className="text-muted-foreground "> - - -- </span>
              ) : (
                <UserStatusButton
                  userId={user.id}
                  activeStatus={user.activeStatus}
                />
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
