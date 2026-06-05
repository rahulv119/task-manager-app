import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { postList } from "../services/listServices";

export default function Sidebar({ open, onCreate }: { open: boolean; onCreate: () => void; }) {
    const [newListTitle, setNewListTitle] = useState("");
    const [openListModal, setOpenListModal] = useState(false);

    async function handleCreateList() {
        if (!newListTitle) {
            alert("Please enter a title for the list");
            return;
        }

        try {
            const data = await postList(newListTitle);
            console.log(data);

            if (data?.message === "List created") {
                alert("List created successfully");
                setNewListTitle("");
            } else {
                alert("Failed to create list");
            }
        } catch (error) {
            console.error("Error creating list:", error);
            alert("An error occurred while creating the list");
        }
        setOpenListModal(false);
    }
    return (
        <div
            className={`fixed top-20 left-0 z-50 h-full w-64 transform transition-transform duration-500 ${open
                ? "translate-x-0"
                : "-translate-x-full"
                }`}
        >
            <ul className="flex flex-col p-4 gap-4">
                <li className=" cursor-pointer">
                    <button
                        className="flex items-center bg-white text-black dark:bg-gray-700 dark:text-white justify-center gap-2 px-4 py-2 border-0 rounded-xl shadow hover:bg-gray-200 dark:hover:bg-gray-500 w-28 h-14 z-10"
                        onClick={onCreate}
                    >
                        <PlusIcon className="w-5 h-5" />
                        <span className="font-medium">Create</span>
                    </button>
                </li>
                <li className="flex items-center gap-2 px-4 py-2 border-0 rounded-full cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-500 w-full">
                    <button onClick={() => setOpenListModal(!openListModal)} className="flex items-center gap-2 text-black dark:text-white">
                        <PlusIcon className="w-5 h-5" />
                        <span className="font-medium">Create new list</span>
                    </button>
                </li>
                <li>
                    {openListModal && (
                        <div className="ml-4 text-gray-300">
                            <label className="block mb-2 font-medium">
                                List Title
                            </label>
                            <input
                                type="text"
                                className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={newListTitle}
                                onChange={(e) => setNewListTitle(e.target.value)}
                            />
                            <div className="flex justify-end gap-3 mt-4">
                                <button
                                    onClick={() =>
                                        handleCreateList()
                                    }
                                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                                >
                                    Create
                                </button>
                            </div>
                        </div>
                    )}
                </li>
            </ul>
        </div>
    );
}