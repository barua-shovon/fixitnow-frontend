"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useActionState, useEffect } from "react";
import { createdSlot } from "../_actions/createSlot";
import { toast } from "sonner";

const times = [
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
  "8:00 PM",
];

export function AddSlotForm() {
  const [state, action, pending] = useActionState(createdSlot, null);

  useEffect(() => {
    if (!state) return;
    if (state.success) {
      toast.success("slot created");
    } else {
      toast.error(state.message ?? "slot didn't created");
    }
  }, [state]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Add a slot</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          action={action}
          className="grid gap-4 sm:grid-cols-4 sm:items-end"
        >
          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input id="date" name="date" type="date" />
          </div>

          {/* Start time */}
          <div className="space-y-2">
            <Label>Start time</Label>
            <Select name="startTime">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {times.map((time) => (
                  <SelectItem key={time} value={time}>
                    {time}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* End time */}
          <div className="space-y-2">
            <Label>End time</Label>
            <Select name="endTime">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {times.map((time) => (
                  <SelectItem key={time} value={time}>
                    {time}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">
            <Plus className="size-4" />
            {pending ? "Adding" : "Add slot"}
          </Button>
        </form>

        {/* Error message goes here later */}
        {/* <p className="mt-3 text-sm text-destructive">End time must be after start time</p> */}
      </CardContent>
    </Card>
  );
}
