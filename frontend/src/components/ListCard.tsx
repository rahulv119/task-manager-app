import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    deleteTask,
    editTask,
    getTasks,
    postTask,
} from "../services/taskServices";

import {
    TrashIcon,
    Plus,
    ChevronDown,
    ChevronUp,
    CheckSquare,
    Square,
    StarIcon,
} from "lucide-react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "../components/ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "./ui/dialog";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";

type Task = {
    id: number;
    title: string;
    description: string;
    deadline: string;
    completed: boolean;
    starred: boolean;
};

type List = {
    id: number;
    title: string;
};

export default function ListCard({ list }: { list: List; }) {
    const cardRef = useRef<HTMLDivElement | null>(null);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [expandedTask, setExpandedTask] = useState<number | null>(null);
    const [add, setAdd] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [deadline, setDeadline] = useState("");
    const [focusedTask, setFocusedTask] = useState<number | null>(null);
    const [dismissingTasks, setDismissingTasks] = useState<number[]>([]);
    useEffect(() => {
        async function fetchTasks() {
            const data =
                await getTasks(
                    list.id
                );

            setTasks(data);
        }
        fetchTasks();
    }, [list.id]);
    useEffect(() => {
        function handleClickOutside(
            e: MouseEvent
        ) {
            if (
                cardRef.current &&
                !cardRef.current.contains(
                    e.target as Node
                )
            ) {
                setFocusedTask(null);
            }
        }

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };
    }, []);

    const completedTasks = tasks.filter((task) => task.completed);
    const activeTasks = tasks
        .filter((task) => !task.completed)
        .sort(
            (a, b) =>
                new Date(a.deadline).getTime() -
                new Date(b.deadline).getTime()
        );
    return (
        <div className="flex justify-center">
            <Card className="w-[800px] h-[600px] bg-white text-black dark:bg-black dark:text-white p-10 shadow-2xl rounded-3xl">
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-4xl font-black">
                        {list.title}
                    </CardTitle>
                    <div className="flex gap-3">
                        <Dialog
                            open={add}
                            onOpenChange={setAdd}
                        >
                            <DialogTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <Plus className="w-4 h-4 text-black dark:text-white" />
                                </Button>
                            </DialogTrigger>

                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>
                                        Create Task
                                    </DialogTitle>
                                </DialogHeader>

                                <div className="flex flex-col gap-4">
                                    <Input
                                        placeholder="Title"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                    />
                                    <Textarea
                                        placeholder="Description"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                    <Input
                                        type="date"
                                        value={deadline}
                                        onChange={(e) => setDeadline(e.target.value)}
                                    />
                                    <Button
                                        onClick={async () => {
                                            await postTask(
                                                title,
                                                description,
                                                deadline,
                                                list.id
                                            );
                                            const data = await getTasks(list.id);
                                            setTasks(data);
                                            setAdd(false);
                                        }}
                                    >
                                        Create
                                    </Button>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                </CardHeader>
                <Separator />
                <CardContent className="p-6">
                    <ScrollArea className="h-[650px] pr-4">
                        <div className="flex flex-col gap-5">
                            {tasks.length ===
                                0 && (
                                    <Card className="p-10 text-center text-muted-foreground border">
                                        No Tasks
                                    </Card>
                                )}
                            {activeTasks.map(
                                (task) => (
                                    <Card
                                        key={task.id}
                                        className={`transition-all duration-500 ${dismissingTasks.includes(task.id)
                                            ? "-translate-x-full opacity-0"
                                            : "translate-x-0 opacity-100"
                                            } ${focusedTask === task.id
                                                ? "ring-2 ring-blue-500"
                                                : ""
                                            } z-10 border border-gray-200 rounded-3xl`}
                                    >
                                        <CardContent className="p-5">
                                            {focusedTask ===
                                                task.id ? (
                                                <div
                                                    ref={cardRef}
                                                    className="bg-muted/50"
                                                >
                                                    <div className="flex gap-4">
                                                        <Input
                                                            value={task.title}
                                                            onChange={(e) => setTasks((prev) => prev.map((t) => t.id === task.id ? { ...t, title: e.target.value } : t))}
                                                        />
                                                        <Input
                                                            type="date"
                                                            value={task.deadline}
                                                            onChange={(e) => setTasks((prev) => prev.map((t) => t.id === task.id ? { ...t, deadline: e.target.value } : t))}
                                                        />
                                                    </div>
                                                    <Textarea
                                                        value={task.description}
                                                        onChange={(e) => setTasks((prev) => prev.map((t) => t.id === task.id ? { ...t, description: e.target.value } : t))}
                                                    />
                                                    <div className="flex justify-between">
                                                        <Button
                                                            onClick={async () => {
                                                                await editTask(task);
                                                                setFocusedTask(null);
                                                            }}
                                                        >
                                                            Save
                                                        </Button>
                                                        <Button
                                                            variant="destructive"
                                                            onClick={async () => {
                                                                await deleteTask(task.id);
                                                                setTasks((prev) => prev.filter((t) => t.id !== task.id));
                                                            }}
                                                        >
                                                            <TrashIcon className="w-4 h-4" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            ) : (<>
                                                <div className="flex flex-col gap-4">
                                                    <div className="flex items-center gap-4">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="shrink-0"
                                                            onClick={async () => {
                                                                const updatedTask = {
                                                                    ...task,
                                                                    starred: !task.starred,
                                                                };

                                                                await editTask(updatedTask);

                                                                setTasks((prev) =>
                                                                    prev.map((t) =>
                                                                        t.id === task.id
                                                                            ? { ...t, starred: !t.starred }
                                                                            : t
                                                                    )
                                                                );
                                                            }}
                                                        >
                                                            <StarIcon
                                                                className={`w-5 h-5 ${task.starred
                                                                        ? "text-yellow-500"
                                                                        : "text-gray-300"
                                                                    }`}
                                                            />
                                                        </Button>

                                                        <div
                                                            className="flex-1 cursor-pointer"
                                                            onClick={() => setFocusedTask(task.id)}
                                                        >
                                                            <h2 className="font-bold text-xl">
                                                                {task.title}
                                                            </h2>
                                                        </div>

                                                        <Badge className="shrink-0">
                                                            {task.deadline}
                                                        </Badge>

                                                        <div className="flex items-center gap-2 shrink-0">
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                onClick={async () => {
                                                                    if (!task.completed) {
                                                                        setDismissingTasks((prev) => [
                                                                            ...prev,
                                                                            task.id,
                                                                        ]);

                                                                        setTimeout(async () => {
                                                                            const updatedTask = {
                                                                                ...task,
                                                                                completed: true,
                                                                            };

                                                                            await editTask(updatedTask);

                                                                            setTasks((prev) =>
                                                                                prev.map((t) =>
                                                                                    t.id === task.id
                                                                                        ? {
                                                                                            ...t,
                                                                                            completed: true,
                                                                                        }
                                                                                        : t
                                                                                )
                                                                            );

                                                                            setDismissingTasks((prev) =>
                                                                                prev.filter(
                                                                                    (id) =>
                                                                                        id !== task.id
                                                                                )
                                                                            );
                                                                        }, 500);
                                                                    }
                                                                }}
                                                            >
                                                                {task.completed ? (
                                                                    <CheckSquare className="w-5 h-5 text-green-500" />
                                                                ) : (
                                                                    <Square className="w-5 h-5 text-gray-400" />
                                                                )}
                                                            </Button>

                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                onClick={() =>
                                                                    setExpandedTask(
                                                                        expandedTask === task.id
                                                                            ? null
                                                                            : task.id
                                                                    )
                                                                }
                                                            >
                                                                {expandedTask === task.id ? (
                                                                    <ChevronUp className="w-5 h-5 text-gray-700 dark:text-gray-400" />
                                                                ) : (
                                                                    <ChevronDown className="w-5 h-5 text-gray-700 dark:text-gray-400" />
                                                                )}
                                                            </Button>

                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                onClick={async () => {
                                                                    await deleteTask(task.id);

                                                                    setTasks((prev) =>
                                                                        prev.filter(
                                                                            (t) =>
                                                                                t.id !== task.id
                                                                        )
                                                                    );
                                                                }}
                                                            >
                                                                <TrashIcon className="w-5 h-5 text-red-500" />
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </div>
                                                {expandedTask === task.id && (
                                                    <p className="mt-2 text-muted-foreground">
                                                        {task.description}
                                                    </p>
                                                )}
                                                </>
                                            )}
                                        </CardContent>
                                    </Card>
                                )
                            )}
                            {completedTasks.length > 0 ? <h2>Completed Tasks</h2> : null}
                            {completedTasks.map((task) => (
                                <Card
                                    key={task.id}
                                    className={`transition-all duration-500 ${dismissingTasks.includes(task.id)
                                        ? "-translate-x-full opacity-0"
                                        : "translate-x-0 opacity-100"
                                        } z-10 border border-gray-200 rounded-3xl`}
                                >
                                    <CardContent className="p-5">
                                        <div className="flex items-center gap-4">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={async () => {
                                                    const updatedTask = {
                                                        ...task,
                                                        starred: !task.starred,
                                                    };
                                                    await editTask(updatedTask);
                                                    setTasks((prev) => prev.map((t) => t.id === task.id ? { ...t, starred: !t.starred } : t));
                                                }}
                                            >
                                                <StarIcon className={`w-5 h-5 ${task.starred ? "text-yellow-500" : "text-gray-300"}`} />
                                            </Button>
                                            <div className="flex flex-col gap-1 flex-1 items-start">
                                                <h3 className="line-through font-bold text-xl">
                                                    {task.title}
                                                </h3>
                                            </div>
                                                <Badge>
                                                    {task.deadline}
                                                </Badge>
                                            <div className="flex gap-2 ml-4">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={async () => {
                                                        if (task.completed) {
                                                            setDismissingTasks((prev) => [...prev, task.id]);
                                                            setTimeout(async () => {
                                                                const updatedTask = {
                                                                    ...task,
                                                                    completed: false,
                                                                };
                                                                await editTask(updatedTask);
                                                                setTasks((prev) => prev.map((t) => t.id === task.id ? { ...t, completed: false } : t));
                                                                setDismissingTasks((prev) => prev.filter((id) => id !== task.id));
                                                            }, 500);
                                                        }
                                                    }}
                                                >
                                                    <CheckSquare className="w-5 h-5 text-green-500" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() =>
                                                        setExpandedTask(
                                                            expandedTask === task.id
                                                                ? null
                                                                : task.id
                                                        )
                                                    }
                                                >
                                                    {expandedTask === task.id ? (
                                                        <ChevronUp className="w-5 h-5 text-gray-400" />
                                                    ) : (
                                                        <ChevronDown className="w-5 h-5 text-gray-400" />
                                                    )}
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={async () => {
                                                        await deleteTask(task.id);

                                                        setTasks((prev) =>
                                                            prev.filter(
                                                                (t) => t.id !== task.id
                                                            )
                                                        );
                                                    }}
                                                >
                                                    <TrashIcon className="w-5 h-5 text-red-500" />
                                                </Button>
                                            </div>
                                        </div>
                                        {expandedTask === task.id && (
                                            <p className="mt-2 text-muted-foreground">
                                                {task.description}
                                            </p>
                                        )}
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
    );
}