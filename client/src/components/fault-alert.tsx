import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { AlertTriangle } from "lucide-react";
import type { FaultAlert as FaultAlertType } from "@shared/schema";

interface FaultAlertProps {
  fault: FaultAlertType | null;
  onDismiss: () => void;
}

const FAULT_MESSAGES: Record<FaultAlertType["type"], { title: string; description: string }> = {
  FAULT_DRYRUN: {
    title: "Dry Run Detected",
    description: "No water flow detected. The pump has been stopped automatically to prevent damage. Check water supply and restart the system.",
  },
  FAULT_VALVE: {
    title: "Valve Malfunction",
    description: "A valve motor has failed to operate correctly. Check valve connections and mechanical operation before continuing.",
  },
};

export function FaultAlert({ fault, onDismiss }: FaultAlertProps) {
  if (!fault) return null;

  const config = FAULT_MESSAGES[fault.type];

  return (
    <AlertDialog open={!!fault} onOpenChange={() => onDismiss()}>
      <AlertDialogContent data-testid="dialog-fault-alert">
        <AlertDialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
            <AlertDialogTitle className="text-xl" data-testid="text-fault-title">
              {config.title}
            </AlertDialogTitle>
          </div>
          <AlertDialogDescription className="text-base leading-relaxed" data-testid="text-fault-description">
            {config.description}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={onDismiss} data-testid="button-dismiss-fault">
            Acknowledge
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
