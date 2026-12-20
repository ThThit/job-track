"use client";

import { CreateJobColumnState, createJobColumn } from "@/app/actions/job-applications";
import { useState, useTransition } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Check, Loader2, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export const COLOR_OPTIONS = [
    { label: "Slate", value: "bg-slate-500" },
    { label: "Blue", value: "bg-blue-500" },
    { label: "Cyan", value: "bg-cyan-500" },
    { label: "Purple", value: "bg-purple-500" },
    { label: "Amber", value: "bg-amber-600" },
    { label: "Green", value: "bg-green-600" },
    { label: "Red", value: "bg-red-500" },
];

const MAX_NAME_LENGTH = 40;

interface CreateJobColumnDialogProps {
    boardId: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function CreateJobColumnDialog({
    boardId,
    open,
    onOpenChange,
}: CreateJobColumnDialogProps) {
    const [name, setName] = useState("");
    const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0].value);
    const [state, setState] = useState<CreateJobColumnState>({ success: false });
    const [isPending, startTransition] = useTransition();

    // start fresh every time the dialog closes
    function handleOpenChange(next: boolean) {
        if (isPending) return;
        if (!next) {
            setName("");
            setSelectedColor(COLOR_OPTIONS[0].value);
            setState({ success: false });
        }
        onOpenChange(next);
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        startTransition(async () => {
            const result = await createJobColumn({ success: false }, formData);
            setState(result);
            if (result.success) {
                setName("");
                setSelectedColor(COLOR_OPTIONS[0].value);
                setState({ success: false });
                onOpenChange(false);
            }
        });
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="gap-0 p-0 sm:max-w-md">
                <DialogHeader className="px-6 pt-6 pb-4">
                    <DialogTitle className="text-lg">New column</DialogTitle>
                    <DialogDescription>Add a stage to your job hunt board.</DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit}>
                    <input type="hidden" name="boardId" value={boardId} />
                    <input type="hidden" name="columnColor" value={selectedColor} />

                    <div className="space-y-5 px-6 pb-6">
                        <div className="space-y-2">
                            <div className="flex items-baseline justify-between">
                                <Label htmlFor="columnName">Name</Label>
                                <span className="text-xs tabular-nums text-muted-foreground">
                                    {name.length}/{MAX_NAME_LENGTH}
                                </span>
                            </div>
                            <Input
                                id="columnName"
                                name="columnName"
                                required
                                autoFocus
                                autoComplete="off"
                                maxLength={MAX_NAME_LENGTH}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. Final Round"
                                className="h-10"
                            />
                        </div>

                        <fieldset className="space-y-2.5">
                            <legend className="mb-2.5 text-sm font-medium">Color</legend>
                            <div className="flex flex-wrap gap-2.5">
                                {COLOR_OPTIONS.map((color) => {
                                    const selected = selectedColor === color.value;
                                    return (
                                        <button
                                            key={color.value}
                                            type="button"
                                            onClick={() => setSelectedColor(color.value)}
                                            title={color.label}
                                            aria-label={color.label}
                                            aria-pressed={selected}
                                            className={cn(
                                                "flex size-9 items-center justify-center rounded-full outline-none transition-all",
                                                "hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/50",
                                                color.value,
                                                selected && "scale-110 ring-2 ring-slate-900 ring-offset-2",
                                            )}
                                        >
                                            {selected && <Check className="size-4 text-white" strokeWidth={3} />}
                                        </button>
                                    );
                                })}
                            </div>
                        </fieldset>

                        {state.error && (
                            <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-destructive">{state.error}</p>
                        )}
                    </div>

                    <DialogFooter className="m-0 px-6 py-4">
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
                            type="submit"
                            disabled={isPending || !name.trim()}
                            className="h-10 min-w-36 gap-2 rounded-lg px-5 shadow-sm"
                        >
                            {isPending ? <Loader2 className="animate-spin" /> : <Plus />}
                            {isPending ? "Creating…" : "Create column"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
