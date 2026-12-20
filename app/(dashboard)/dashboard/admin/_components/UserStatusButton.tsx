"use client";

import { Button } from "@/components/ui/button";
import { updateUserStatus } from "../_actions/updateUserStatu";
import { toast } from "sonner";

type payload = {
  userId: string;
  activeStatus: "ACTIVE" | "BLOCKED";
};

export function UserStatusButton({ userId, activeStatus }: payload) {
  const handleUserStatus = async () => {
    const status = activeStatus == "ACTIVE" ? "BLOCKED" : "ACTIVE";
    const result = await updateUserStatus(userId, status);
    if (result && result.success) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  };

  return (
    <Button
      onClick={handleUserStatus}
      variant={activeStatus == "ACTIVE" ? "destructive" : "outline"}
    >
      {activeStatus == "ACTIVE" ? "Ban" : "Unban"}
    </Button>
  );
}
