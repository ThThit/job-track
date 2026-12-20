import KanbanBoard from "@/components/kanban-board";
import { getSession } from "@/lib/auth/auth";
import connectDB from "@/lib/db";
import { Board } from "@/lib/models";
import { initializeUserBoard } from "@/lib/init-user-board";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function getBoard(userId: string) {
    await connectDB();

    const boardDoc = await Board.findOne({
        userId: userId,
        name: "Job Hunt",
    }).populate({
        path: "columns",
        populate: {
            path: "jobApplications",
        }
    });

    if (!boardDoc) return null;

    const board = JSON.parse(JSON.stringify(boardDoc));

    return board;
}

async function DashBoardPage() {
    const session = await getSession();

    if (!session?.user) {
        redirect("/sign-in");
    }

    let board = await getBoard(session.user.id);

    if (!board) {
        await initializeUserBoard(session.user.id);
        board = await getBoard(session.user.id);
    }

    return (
        // desktop: exactly one screen tall (viewport minus the 4rem navbar + its 1px border)
        <div className="flex flex-col bg-white md:h-[calc(100dvh-4rem-1px)]">
            <div className="container mx-auto flex flex-1 flex-col px-0 pt-4 pb-20 md:min-h-0 md:pt-5">
                <div className="mb-4 shrink-0">
                    <h1 className="text-3xl font-bold text-black">
                        {board?.name ?? "Job Hunt"}
                    </h1>
                    <p className="text-gray-600">
                        Track your job applications
                    </p>
                </div>
                <KanbanBoard board={board} userId={session.user.id} />
            </div>
        </div>
    )
}


export default function DashBoard() {
    return (
        <Suspense fallback={<p>Loading....</p>}>
            <DashBoardPage></DashBoardPage>
        </Suspense>
    )
}