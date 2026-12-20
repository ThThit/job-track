"use client";

import { useState, useTransition } from "react";
import { Check, Loader2, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import ConfirmDeleteDialog from "./confirm-delete-dialog";
import { COLOR_OPTIONS } from "./create-job-column-dialog";
import { deleteJobColumn, updateJobColumn } from "@/app/actions/job-applications";
import { Column } from "@/lib/models/models.types";
import { cn } from "@/lib/utils";

interface ColumnActionsMenuProps {
    column: Column;
    /** the header color currently shown (column.color or its fallback) */
    accentColor: string;
    onEdit: () => void;
}

export default function ColumnActionsMenu({ column, accentColor, onEdit }: ColumnActionsMenuProps) {
    const [open, setOpen] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();
    const jobCount = column.jobApplications.length;

    function handleOpenChange(next: boolean) {
        setOpen(next);
        if (!next) setError(null);
    }

    function changeColor(color: string) {
        if (color === accentColor) return;
        const formData = new FormData();
        formData.set("columnId", column._id);
        formData.set("columnName", column.name);
        formData.set("columnColor", color);
        startTransition(async () => {
            const result = await updateJobColumn({ success: false }, formData);
            if (!result.success) setError(result.error ?? "Could not change color");
        });
    }

    async function handleDelete() {
        const result = await deleteJobColumn(column._id);
        return result.error ? { error: result.error } : undefined;
    }

    return (
        <>
        <DropdownMenu modal={false} open={open} onOpenChange={handleOpenChange}>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`${column.name} column actions`}
                    className="ml-auto text-white hover:bg-white/20 hover:text-white aria-expanded:bg-white/20 aria-expanded:text-white"
                >
                    <MoreHorizontal />
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" sideOffset={6} className="w-52 rounded-xl p-1.5">
                <DropdownMenuGroup>
                    <DropdownMenuItem className="group/item gap-2.5 rounded-lg px-2 py-1.5" onSelect={onEdit}>
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-600 transition-colors group-focus/item:bg-white group-focus/item:text-foreground">
                            <Pencil />
                        </span>
                        <span className="font-medium text-foreground">Rename</span>
                    </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                {/* quick color change */}
                <DropdownMenuLabel className="flex items-center justify-between px-2 pt-1.5">
                    Header color
                    {isPending && <Loader2 className="size-3.5 animate-spin" />}
                </DropdownMenuLabel>
                <div role="group" aria-label="Header color" className="flex flex-wrap gap-2 px-2 pt-1 pb-2.5">
                    {COLOR_OPTIONS.map((color) => {
                        const selected = color.value === accentColor;
                        return (
                            <DropdownMenuItem
                                key={color.value}
                                title={color.label}
                                aria-label={`${color.label}${selected ? " (current)" : ""}`}
                                disabled={isPending}
                                onSelect={(e) => {
                                    e.preventDefault(); // stay open so the change is visible
                                    changeColor(color.value);
                                }}
                                className={cn(
                                    "rounded-full p-0.5 transition-transform hover:scale-110 focus:scale-110 focus:bg-transparent",
                                    selected ? "ring-2 ring-slate-800" : "focus:ring-2 focus:ring-slate-300",
                                )}
                            >
                                <span
                                    className={cn(
                                        "flex size-6 items-center justify-center rounded-full shadow-inner",
                                        color.value,
                                    )}
                                >
                                    {selected && <Check className="size-3.5 text-white" strokeWidth={3} />}
                                </span>
                            </DropdownMenuItem>
                        );
                    })}
                </div>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                    variant="destructive"
                    disabled={isPending}
                    className="group/item gap-2.5 rounded-lg px-2 py-1.5"
                    onSelect={() => setConfirmOpen(true)}
                >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-red-50 transition-colors group-focus/item:bg-white">
                        <Trash2 />
                    </span>
                    <span className="font-medium">Delete</span>
                </DropdownMenuItem>

                {error && <p className="px-2 pt-1.5 pb-1 text-xs text-destructive">{error}</p>}
            </DropdownMenuContent>
        </DropdownMenu>
        <ConfirmDeleteDialog
            open={confirmOpen}
            onOpenChange={setConfirmOpen}
            title={`Delete "${column.name}"?`}
            description={
                jobCount > 0 ? (
                    <>
                        This column and its <strong className="text-foreground">{jobCount} {jobCount === 1 ? "application" : "applications"}</strong> will be
                        permanently deleted. This can&apos;t be undone.
                    </>
                ) : (
                    "This column will be permanently deleted. This can't be undone."
                )
            }
            confirmLabel="Delete column"
            onConfirm={handleDelete}
        />
        </>
    );
}
