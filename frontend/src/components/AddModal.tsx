import { useState } from "react";
import { postTask } from "../services/taskServices";

type List = {
    id: number;
    title: string;
};

export default function AddModal({
    setCreateModalOpen,
    lists
}: {
    setCreateModalOpen: (open: boolean) => void;
    lists: List[];
}) {
    const [title, setTitle] =
        useState("");

    const [description, setDescription] =
        useState("");

    const [deadline, setDeadline] =
        useState("");

    const [listId, setListId] =
        useState<number>(
            lists[0]?.id || 0
        );

    async function handleSubmit() {
        if (
            !title ||
            !description ||
            !deadline ||
            !listId
        ) {
            alert(
                "Please fill all fields"
            );
            return;
        }

        try {
            const data =
                await postTask(
                    title,
                    description,
                    deadline,
                    listId
                );

            console.log(data);

            if (
                data?.message ===
                "Task created"
            ) {
                alert(
                    "Task created successfully"
                );

                setCreateModalOpen(
                    false
                );
            } else {
                alert(
                    "Failed creating task"
                );
            }
        } catch (err) {
            console.error(err);

            alert(
                "Something went wrong"
            );
        }
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            <div
                onClick={() =>
                    setCreateModalOpen(false)
                }
                className="absolute inset-0 bg-black/50 "
            />
            <div className="relative bg-white w-[90%] max-w-lg rounded-2xl p-6 shadow-2xl dark:bg-gray-700">
                <h2 className="text-2xl font-bold mb-6">
                    Create Task
                </h2>
                <div className="mb-4">
                    <label className="block mb-2 font-medium">
                        Title
                    </label>

                    <input
                        type="text"
                        placeholder="Task title"
                        value={title}
                        onChange={(e) =>
                            setTitle(e.target.value)
                        }
                        className="w-full border rounded-lg p-3 mb-4"
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-2 font-medium">
                        Description
                    </label>
                    <textarea
                        placeholder="Description"
                        value={description}
                        onChange={(e) =>
                            setDescription(
                                e.target.value
                            )
                        }
                        className="w-full border rounded-lg p-3 mb-4"
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-2 font-medium">
                        Deadline
                    </label>
                    <input
                        type="date"
                        value={deadline}
                        onChange={(e) =>
                            setDeadline(
                                e.target.value
                            )
                        }
                        className="w-full border rounded-lg p-3"
                    />
                </div>
                <div className="mb-6">
                    <label className="block mb-2 font-medium">
                        Select List
                    </label>
                    <select
                        value={listId}
                        onChange={(e) =>setListId(Number(e.target.value))}
                        className="w-full border rounded-lg p-3"
                    >
                        {lists.map((list) => (
                            <option
                                key={list.id}
                                value={list.id}
                                className="p-2 border rounded-b-lg bg-white text-black dark:bg-gray-700 dark:text-white"
                            >
                                {list.title}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="flex justify-end gap-3">
                    <button
                        onClick={() =>
                            setCreateModalOpen(false)
                        }
                        className="border px-4 py-2 rounded-lg"
                    >
                        Cancel
                    </button>
                    <button
                        className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                        onClick={handleSubmit}
                    >
                        Create
                    </button>
                </div>
            </div>
        </div>
    );
}