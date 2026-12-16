"use client";

import { User } from "@/types/user";
import { UserFormValues } from "@/schemas/userSchema";
import UserForm from "./UserForm";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface UserDialogProps {
  open: boolean;
  user: User | null;
  submitting: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: UserFormValues) => Promise<void>;
}

export default function UserDialog({
  open,
  user,
  submitting,
  onOpenChange,
  onSubmit,
}: UserDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!submitting) onOpenChange(value);
      }}
    >
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {user ? "Edit User" : "Add User"}
          </DialogTitle>

          <DialogDescription>
            {user
              ? "Update the details of this user."
              : "Enter the details to create a new user."}
          </DialogDescription>
        </DialogHeader>

        {open && (
          <UserForm
            key={user?.id ?? "new"}
            user={user}
            submitting={submitting}
            onSubmit={onSubmit}
            onCancel={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}