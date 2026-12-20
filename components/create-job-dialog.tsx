"use client"

// also used as edit job dialog

import { Banknote, Briefcase, Building2, Check, Link2, Loader2, MapPin, Pencil, Plus, Tag, type LucideIcon } from "lucide-react";
import { Button } from "./ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useTransition, useState } from "react";
import { createJobAction, updateJobApplication } from "@/app/actions/job-applications";
import { JobApplication } from "@/lib/models/models.types";
import { CreateJobState } from "@/app/actions/job-applications";
import { cn } from "@/lib/utils";

const INPUT_WITH_ICON = "h-10 pl-9";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3>
            {children}
        </section>
    );
}

function Field({
    id,
    label,
    required,
    hint,
    icon: Icon,
    className,
    children,
}: {
    id: string;
    label: string;
    required?: boolean;
    hint?: string;
    icon?: LucideIcon;
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <div className={cn("space-y-2", className)}>
            <div className="flex items-baseline justify-between gap-2">
                <Label htmlFor={id}>
                    {label}
                    {required && <span className="text-red-500">*</span>}
                </Label>
                {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
            </div>
            {Icon ? (
                <div className="relative">
                    <Icon aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    {children}
                </div>
            ) : (
                children
            )}
        </div>
    );
}

interface CreateJobApplicationDialogProps {
    columnId: string;
    boardId: string;
    job?: JobApplication;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** extra classes for the "Add Job" trigger button */
    triggerClassName?: string;
    /** Tailwind bg-* class for the plus icon on the trigger */
    accentColor?: string;
}

export default function CreateJobApplicationDialog({
    columnId,
    boardId,
    job, 
    open,
    onOpenChange,
    triggerClassName,
    accentColor = "bg-slate-500",
}: CreateJobApplicationDialogProps) {
    const [internalOpen, setInternalOpen] = useState(false);
    const isOpen = open ?? internalOpen;
    const setIsOpen = onOpenChange ?? setInternalOpen;
    const [state, setState] = useState<CreateJobState>({ success: false });
    const [isPending, startTransition] = useTransition();

    function handleOpenChange(next: boolean) {
        if (isPending) return; // don't close mid-save
        if (!next) setState({ success: false });
        setIsOpen(next);
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        startTransition(async () => {
            const result = job
                ? await updateJobApplication({ success: false }, formData)
                : await createJobAction({ success: false }, formData);
            setState(result);
            if (result.success) setIsOpen(false);
        });
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            {!job && (
                <DialogTrigger asChild>
                    <Button
                        variant="ghost"
                        className={cn(
                            "group/add h-10 w-full justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white/60 text-sm font-medium text-muted-foreground",
                            "hover:border-solid hover:bg-white hover:text-foreground hover:shadow-sm",
                            triggerClassName,
                        )}
                    >
                        <span
                            aria-hidden
                            className={cn(
                                "flex size-5 items-center justify-center rounded-full text-white transition-transform group-hover/add:scale-110",
                                accentColor,
                            )}
                        >
                            <Plus className="size-3.5" strokeWidth={3} />
                        </span>
                        Add job
                    </Button>
                </DialogTrigger>
            )}
            <DialogContent className="flex max-h-[90dvh] flex-col gap-0 p-0 sm:max-w-2xl">
                <DialogHeader className="flex-row items-center gap-3 border-b px-6 py-5">
                    <span
                        aria-hidden
                        className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm", accentColor)}
                    >
                        {job ? <Pencil className="size-5" /> : <Briefcase className="size-5" />}
                    </span>
                    <div className="space-y-0.5">
                        <DialogTitle className="text-lg">{job ? "Edit application" : "New application"}</DialogTitle>
                        <DialogDescription>
                            {job ? `${job.position} at ${job.company}` : "Track a new job you're interested in."}
                        </DialogDescription>
                    </div>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
                    <input type="hidden" name="columnId" value={columnId} />
                    <input type="hidden" name="boardId" value={boardId} />
                    {job && <input type="hidden" name="jobId" value={job._id} />}

                    <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-6 py-5">
                        <Section title="Role">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <Field id="position" label="Position" required icon={Briefcase}>
                                    <Input id="position" name="position" required autoFocus placeholder="e.g. Frontend Developer" defaultValue={job?.position ?? ""} className={INPUT_WITH_ICON} />
                                </Field>
                                <Field id="company" label="Company" required icon={Building2}>
                                    <Input id="company" name="company" required placeholder="e.g. Acme Inc." defaultValue={job?.company ?? ""} className={INPUT_WITH_ICON} />
                                </Field>
                                <Field id="location" label="Location" icon={MapPin}>
                                    <Input id="location" name="location" placeholder="e.g. Remote, Bangkok" defaultValue={job?.location ?? ""} className={INPUT_WITH_ICON} />
                                </Field>
                                <Field id="salary" label="Salary" icon={Banknote}>
                                    <Input id="salary" name="salary" placeholder="e.g. $100k – $150k" defaultValue={job?.salary ?? ""} className={INPUT_WITH_ICON} />
                                </Field>
                                <Field id="jobUrl" label="Job posting URL" icon={Link2} className="sm:col-span-2">
                                    <Input id="jobUrl" name="jobUrl" type="url" placeholder="https://…" defaultValue={job?.jobUrl ?? ""} className={INPUT_WITH_ICON} />
                                </Field>
                            </div>
                        </Section>

                        <Section title="Details">
                            <Field id="tags" label="Tags" hint="Separate with commas" icon={Tag}>
                                <Input id="tags" name="tags" placeholder="React, Tailwind, High pay" defaultValue={job?.tags?.join(", ") ?? ""} className={INPUT_WITH_ICON} />
                            </Field>
                            <Field id="description" label="Description">
                                <Textarea id="description" name="description" rows={3} placeholder="What's the role about?" defaultValue={job?.description ?? ""} className="resize-none" />
                            </Field>
                            <Field id="notes" label="Notes">
                                <Textarea id="notes" name="notes" rows={3} placeholder="Contacts, interview dates, follow-ups…" defaultValue={job?.notes ?? ""} className="resize-none" />
                            </Field>
                        </Section>

                        {state.error && (
                            <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-destructive">{state.error}</p>
                        )}
                    </div>

                    <DialogFooter className="m-0 shrink-0 px-6 py-4">
                        <Button
                            type="button"
                            variant="ghost"
                            disabled={isPending}
                            className="h-10 min-w-24 rounded-lg px-4 text-muted-foreground hover:text-foreground"
                            onClick={() => handleOpenChange(false)}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isPending} className="h-10 min-w-40 gap-2 rounded-lg px-5 shadow-sm">
                            {isPending ? (
                                <Loader2 className="animate-spin" />
                            ) : job ? (
                                <Check />
                            ) : (
                                <Plus />
                            )}
                            {isPending ? (job ? "Saving…" : "Adding…") : (job ? "Save changes" : "Add application")}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
