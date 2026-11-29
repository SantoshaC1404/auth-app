import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useDeleteAccount } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/auth.store";
import { TriangleAlert } from "lucide-react";

export const DeleteAccountModal = ({ isOpen, onClose }) => {
  const { submitDeleteAccount, isLoading } = useDeleteAccount();
  const user = useAuthStore((s) => s.user);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[440px] border-border bg-card shadow-2xl z-[100] rounded-2xl p-6 overflow-hidden">
        <DialogHeader className="space-y-4 text-left sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center text-destructive shrink-0">
              <TriangleAlert size={22} />
            </div>
            <DialogTitle className="text-xl font-bold text-destructive/90">
              Are you absolutely sure?
            </DialogTitle>
          </div>
          <DialogDescription className="text-sm font-medium text-muted-foreground leading-relaxed">
            Your account{" "}
            <span className="font-bold text-foreground">{user?.email}</span>{" "}
            will be permanently deleted.
            <br />
            This cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex flex-col sm:flex-row gap-3 mt-6">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="cursor-pointer flex-1 h-11 font-bold rounded-xl border-border hover:bg-muted"
          >
            No, keep my account
          </Button>
          <Button
            variant="destructive"
            onClick={async () => {
              await submitDeleteAccount();
              onClose();
            }}
            disabled={isLoading}
            className="cursor-pointer flex-1 h-11 font-bold rounded-xl bg-destructive hover:bg-destructive/90 shadow-md shadow-destructive/20"
          >
            {isLoading ? "Deleting..." : "Yes, delete permanently"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
