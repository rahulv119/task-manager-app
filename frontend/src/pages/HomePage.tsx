import {
    useEffect,
    useState,
} from "react";
import ListCard from "../components/ListCard";

type List = {
    id: number;
    title: string;
};

export default function HomePage() {
    const [lists, setLists]=useState<List[]>([]);

    useEffect(() => {
        fetchLists();
    }, []);

    async function fetchLists() {
        const res = await fetch(
            "http://localhost:3000/lists",
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem(
                        "token"
                    )}`,
                },
            }
        );
        const data = await res.json();
        console.log(data);
        setLists(Array.isArray(data) ? data : []);
    }

    return (
        <div className="flex gap-10 p-6 bg-gray-100 dark:bg-[#1B1B1B]">
            <div className="flex-1 flex flex-col gap-6">
                {lists.length ===
                    0 && (
                        <div className="border rounded-xl p-6 text-center text-gray-500">
                            No Lists
                        </div>
                    )}
                {lists.length > 0 && (
                    lists.map((list) => (
                        <ListCard key={list.id} list={list} />
                    ))
                )}
            </div>
        </div>
    );
}