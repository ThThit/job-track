import connnectDb from "./db";
import { Board, Column } from "./models";

// header colors match each status: neutral → active → in progress → success → failure
const DEFAULT_COLUMNS = [
    { name: "Wish List", order: 0, color: "bg-slate-500" },
    { name: "Applied", order: 1, color: "bg-blue-500" },
    { name: "Interviewing", order: 2, color: "bg-amber-600" },
    { name: "Offer", order: 3, color: "bg-green-600" },
    { name: "Rejected", order: 4, color: "bg-red-500" },
];

export async function initializeUserBoard(userId: string) {
    try {
        await connnectDb();

        // check board is alrady exists
        const existingBoard = await Board.findOne({ userId, name: "Job Hunt" });

        if (existingBoard) {
            return existingBoard;
        }

        // crate if not
        const board = await Board.create({
            name: "Job Hunt",
            userId, 
            columnId: []
        });


        // crate defult column
        const columns = await Promise.all(
            DEFAULT_COLUMNS.map((col) =>
                Column.create({
                    name: col.name,
                    order: col.order,
                    color: col.color,
                    boardId: board._id,
                    jobApplications: [],
                })
            )
        );

        // update the board with new column
        board.columns = columns.map((col) => col._id);
        await board.save();

    } catch (err) {
        throw err;
    }
}