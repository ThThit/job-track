"use client";

import { useState, useTransition } from "react";
import { Loader2, Trash2 } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";

interface ConfirmDeleteDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description: React.ReactNode;
    confirmLabel?: string;
    /** runs the delete; return { error } to keep the dialog open and show it */
    onConfirm: () => Promise<{ error?: string } | void>;
}

export default function ConfirmDeleteDialog({
    open,
    onOpenChange,
    title,
    description,
    confirmLabel = "Delete",
    onConfirm,
}: ConfirmDeleteDialogProps) {
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    function handleOpenChange(next: boolean) {
        if (isPending) return; // don't close mid-delete
        if (!next) setError(null);
        onOpenChange(next);
    }

    function handleConfirm() {
        setError(null);
        startTransition(async () => {
            try {
                const result = await onConfirm();
                if (result && result.error) {
                    setError(result.error);
                    return;
                }
                onOpenChange(false);
            } catch (err) {
                setError((err as Error).message || "Something went wrong");
            }
        });
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="max-w-sm p-5" showCloseButton={false}>
                <DialogHeader className="items-center gap-3 text-center sm:items-start sm:text-left">
                    <div className="flex items-start gap-4">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                            <Trash2 className="size-5" />
                        </span>
                        <div className="space-y-1.5 pt-0.5">
                            <DialogTitle>{title}</DialogTitle>
                            <DialogDescription>{description}</DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                {error && <p className="text-sm text-destructive">{error}</p>}

                <DialogFooter className="-mx-5 -mb-5 px-5">
                    <Button
                        type="button"
                        variant="ghost"
                        disabled={isPending}
                        className="h-10 min-w-24 rounded-lg px-4 text-muted-foreground hover:text-foreground"
                        onClick={() => handleOpenChange(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        disabled={isPending}
                        className="h-10 min-w-32 gap-2 rounded-lg bg-red-600 px-5 text-white shadow-sm hover:bg-red-700"
                        onClick={handleConfirm}
                    >
                        {isPending ? <Loader2 className="animate-spin" /> : <Trash2 />}
                        {isPending ? "Deleting…" : confirmLabel}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
