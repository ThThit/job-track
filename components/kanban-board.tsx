"use client";

import {
    Board,
    Column,
} from "@/lib/models/models.types";
import {
    Award,
    Calendar,
    CheckCircle2,
    Mic,
    XCircle,
    Plus,
    Inbox,
} from "lucide-react";
import { Button } from "./ui/button";
import CreateJobApplicationDialog from "./create-job-dialog";
import JobApplicationCard from "./job-application-card";
import { useState } from "react";
import CreateJobColumnDialog from "./create-job-column-dialog";
import ColumnActionsMenu from "./column-actions-menu";
import { cn } from "@/lib/utils";

interface kanbanBoardProps {
    board: Board;
    userId: string;
}

// map colums to color and
interface ColConfig {
    color: string;
    icon: React.ReactNode;
}

const COLUMN_CONFIG: Array<ColConfig> = [
    {
        color: "bg-slate-500",
        icon: <Calendar className="h-4 w-4" />,
    },
    {
        color: "bg-blue-500",
        icon: <CheckCircle2 className="h-4 w-4" />,
    },
    {
        color: "bg-amber-600",
        icon: <Mic className="h-4 w-4" />,
    },
    {
        color: "bg-green-600",
        icon: <Award className="h-4 w-4" />,
    },
    {
        color: "bg-red-500",
        icon: <XCircle className="h-4 w-4" />,
    },
];

// tinted surfaces for each header color (full class names so Tailwind generates them)
interface StatusTint {
    surface: string; // column body background
    ring: string; // column border
    dashed: string; // empty-state border
}

const STATUS_TINTS: Record<string, StatusTint> = {
    "bg-slate-500": { surface: "bg-slate-100", ring: "ring-slate-300", dashed: "border-slate-300" },
    "bg-gray-500": { surface: "bg-gray-100", ring: "ring-gray-300", dashed: "border-gray-300" },
    "bg-blue-500": { surface: "bg-blue-50", ring: "ring-blue-200", dashed: "border-blue-300" },
    "bg-cyan-500": { surface: "bg-cyan-50", ring: "ring-cyan-200", dashed: "border-cyan-300" },
    "bg-purple-500": { surface: "bg-purple-50", ring: "ring-purple-200", dashed: "border-purple-300" },
    "bg-amber-600": { surface: "bg-amber-50", ring: "ring-amber-200", dashed: "border-amber-300" },
    "bg-yellow-500": { surface: "bg-yellow-50", ring: "ring-yellow-200", dashed: "border-yellow-300" },
    "bg-green-600": { surface: "bg-green-50", ring: "ring-green-200", dashed: "border-green-300" },
    "bg-green-500": { surface: "bg-green-50", ring: "ring-green-200", dashed: "border-green-300" },
    "bg-red-500": { surface: "bg-red-50", ring: "ring-red-200", dashed: "border-red-300" },
};

const FALLBACK_CONFIG: ColConfig = {
    color: "bg-gray-500",
    icon: <Calendar className="h-4 w-4" />,
};

function DroppableColumn({
    column,
    config,
    boardId,
    onEdit,
}: {
    column: Column;
    config: ColConfig;
    boardId: string;
    onEdit: () => void;
}) {
    const accentColor = column.color || config.color;
    const tint = STATUS_TINTS[accentColor] ?? STATUS_TINTS["bg-gray-500"];
    const jobCount = column.jobApplications.length;

    return (
        <section
            aria-label={column.name}
            className={cn(
                // desktop: share the row width (min 15rem each) and fill the board's height
                "group/column flex w-full shrink-0 flex-col overflow-hidden rounded-xl shadow-sm ring-1 md:h-full md:min-w-60 md:max-w-80 md:flex-1",
                tint.surface,
                tint.ring,
            )}
        >
            {/* header: solid status color */}
            <header className={cn("flex items-center gap-2 px-3 py-3 text-white", accentColor)}>
                <span
                    aria-hidden
                    className="flex size-7 shrink-0 items-center justify-center rounded-md bg-white/20"
                >
                    {config.icon}
                </span>
                <h2 className="min-w-0 truncate text-sm font-semibold" title={column.name}>
                    {column.name}
                </h2>
                <span className="rounded-full bg-white/25 px-2 py-0.5 text-xs font-semibold tabular-nums">
                    {jobCount}
                </span>
                <ColumnActionsMenu column={column} accentColor={accentColor} onEdit={onEdit} />
            </header>

            {/* cards */}
            <div className="flex min-h-72 flex-1 flex-col gap-2 overflow-y-auto p-2 md:min-h-0">
                {jobCount === 0 ? (
                    <div className={cn("flex flex-1 flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed px-4 py-8 text-center", tint.dashed)}>
                        <Inbox className="h-5 w-5 text-slate-400" />
                        <p className="text-xs text-muted-foreground">No applications yet</p>
                    </div>
                ) : (
                    column.jobApplications.map((job) => (
                        <JobApplicationCard
                            key={job._id}
                            job={job}
                            columns={[]}
                            accentColor={accentColor}
                        />
                    ))
                )}
            </div>

            {/* add job */}
            <div className="p-2 pt-1">
                <CreateJobApplicationDialog
                    columnId={column._id}
                    boardId={boardId}
                    triggerClassName={tint.dashed}
                    accentColor={accentColor}
                />
            </div>
        </section>
    );
}

export default function KanbanBoard({
    board,
    userId,
}: kanbanBoardProps) {
    const columns = board.columns;
    const [createJobColumnOpen, setCreateJobColumnOpen] = useState(false);

    return (
        <>
            {/* desktop: fills the remaining screen height; columns scroll internally */}
            <div className="flex flex-col gap-4 pb-2 md:min-h-0 md:flex-1 md:flex-row md:overflow-x-auto scrollbar-hidden">
                {columns.map((col, key) => (
                    <DroppableColumn
                        key={col._id}
                        column={col}
                        config={COLUMN_CONFIG[key] || FALLBACK_CONFIG}
                        boardId={board._id}
                        onEdit={() => {}}
                    />
                ))}
            </div>
            <Button
                onClick={() => setCreateJobColumnOpen(true)}
                className="fixed bottom-6 right-6 z-40 h-11 gap-2 rounded-full px-5 shadow-lg"
            >
                <Plus className="h-4 w-4" />
                Create Column
            </Button>
            <CreateJobColumnDialog
                boardId={board._id}
                open={createJobColumnOpen}
                onOpenChange={setCreateJobColumnOpen}
            />
        </>
    );
}
