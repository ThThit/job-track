"use client";

import { Column, JobApplication } from "@/lib/models/models.types";
import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "@/components/ui/button";
import {
    Banknote,
    ExternalLink,
    MapPin,
    MoreHorizontal,
    Pencil,
    StickyNote,
    Trash2,
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { deleteJobApplication } from "@/app/actions/job-applications";
import CreateJobApplicationDialog from "./create-job-dialog";
import ConfirmDeleteDialog from "./confirm-delete-dialog";
import { cn } from "@/lib/utils";

const MAX_VISIBLE_TAGS = 3;

interface JobApplicationCardProps {
    job: JobApplication;
    columns: Column[];
    /** Tailwind bg-* class of the column header, used for the left accent strip */
    accentColor?: string;
    dragHandleProps?: React.HtmlHTMLAttributes<HTMLElement>;
}

export default function JobApplicationCard({
    job,
    columns,
    accentColor = "bg-slate-500",
    dragHandleProps,
}: JobApplicationCardProps) {
    const [editOpen, setEditOpen] = useState(false);

    const [confirmOpen, setConfirmOpen] = useState(false);

    async function handleDelete() {
        const result = await deleteJobApplication(job._id);
        return result.error ? { error: result.error } : undefined;
    }

    const tags = job.tags ?? [];
    const visibleTags = tags.slice(0, MAX_VISIBLE_TAGS);
    const hiddenTagCount = tags.length - visibleTags.length;
    const companyInitial = job.company?.trim().charAt(0).toUpperCase() || "?";
    const hasMeta = Boolean(job.location || job.salary);

    return (
        <>
            <Card
                size="sm"
                className="group relative gap-0 bg-white pl-1 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                {...dragHandleProps}
            >
                {/* status accent strip */}
                <span aria-hidden className={cn("absolute inset-y-0 left-0 w-1", accentColor)} />

                <div className="flex flex-col gap-3 px-3">
                    {/* header: company avatar, title, menu */}
                    <div className="flex items-start gap-3">
                        <div
                            aria-hidden
                            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-semibold text-foreground/70"
                        >
                            {companyInitial}
                        </div>
                        <div className="min-w-0 flex-1">
                            <h3 className="truncate text-sm font-semibold leading-tight text-foreground" title={job.position}>
                                {job.position}
                            </h3>
                            <p className="truncate text-xs text-muted-foreground" title={job.company}>
                                {job.company}
                            </p>
                        </div>
                        <DropdownMenu modal={false}>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon-xs"
                                    aria-label="Job actions"
                                    className="-mr-1 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 md:data-[state=open]:opacity-100"
                                >
                                    <MoreHorizontal />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" sideOffset={6} className="w-44 rounded-xl p-1.5">
                                <DropdownMenuItem
                                    className="group/item gap-2.5 rounded-lg px-2 py-1.5"
                                    onSelect={() => setEditOpen(true)}
                                >
                                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-600 transition-colors group-focus/item:bg-white group-focus/item:text-foreground">
                                        <Pencil />
                                    </span>
                                    <span className="font-medium text-foreground">Edit</span>
                                </DropdownMenuItem>
                                {job.jobUrl && (
                                    <DropdownMenuItem asChild className="group/item gap-2.5 rounded-lg px-2 py-1.5">
                                        <a href={job.jobUrl} target="_blank" rel="noopener noreferrer">
                                            <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600 transition-colors group-focus/item:bg-white">
                                                <ExternalLink />
                                            </span>
                                            <span className="font-medium text-foreground">Open posting</span>
                                        </a>
                                    </DropdownMenuItem>
                                )}
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    variant="destructive"
                                    className="group/item gap-2.5 rounded-lg px-2 py-1.5"
                                    onSelect={() => setConfirmOpen(true)}
                                >
                                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-red-50 transition-colors group-focus/item:bg-white">
                                        <Trash2 />
                                    </span>
                                    <span className="font-medium">Delete</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    {/* location / salary */}
                    {hasMeta && (
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                            {job.location && (
                                <span className="inline-flex min-w-0 items-center gap-1">
                                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                                    <span className="truncate">{job.location}</span>
                                </span>
                            )}
                            {job.salary && (
                                <span className="inline-flex min-w-0 items-center gap-1">
                                    <Banknote className="h-3.5 w-3.5 shrink-0" />
                                    <span className="truncate">{job.salary}</span>
                                </span>
                            )}
                        </div>
                    )}

                    {job.description && (
                        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                            {job.description}
                        </p>
                    )}

                    {/* footer: tags, notes indicator, posting link */}
                    {(tags.length > 0 || job.notes || job.jobUrl) && (
                        <div className="flex items-center gap-2 border-t pt-2.5">
                            <div className="flex min-w-0 flex-1 flex-wrap gap-1">
                                {visibleTags.map((tag, index) => (
                                    <span
                                        key={index}
                                        className="max-w-28 truncate rounded-md bg-blue-50 px-1.5 py-0.5 text-[11px] font-medium text-blue-700"
                                    >
                                        {tag}
                                    </span>
                                ))}
                                {hiddenTagCount > 0 && (
                                    <span
                                        className="rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                                        title={tags.slice(MAX_VISIBLE_TAGS).join(", ")}
                                    >
                                        +{hiddenTagCount}
                                    </span>
                                )}
                            </div>
                            {job.notes && (
                                <span title="Has notes" className="text-muted-foreground">
                                    <StickyNote className="h-3.5 w-3.5" />
                                    <span className="sr-only">Has notes</span>
                                </span>
                            )}
                            {job.jobUrl && (
                                <a
                                    href={job.jobUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                    title="Open job posting"
                                >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    <span className="sr-only">Open job posting</span>
                                </a>
                            )}
                        </div>
                    )}
                </div>
            </Card>
            <ConfirmDeleteDialog
                open={confirmOpen}
                onOpenChange={setConfirmOpen}
                title="Delete application?"
                description={
                    <>
                        <strong className="text-foreground">{job.position}</strong> at{" "}
                        <strong className="text-foreground">{job.company}</strong> will be permanently deleted. This
                        can&apos;t be undone.
                    </>
                }
                confirmLabel="Delete job"
                onConfirm={handleDelete}
            />
            <CreateJobApplicationDialog
                job={job}
                columnId={job.columnId ?? ""}
                boardId={job.boardId ?? ""}
                open={editOpen}
                onOpenChange={setEditOpen}
                accentColor={accentColor}
            />
        </>
    );
}
