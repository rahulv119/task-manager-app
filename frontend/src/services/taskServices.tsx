type Task = {
    id: number;
    title: string;
    description: string;
    deadline: string;
    completed: boolean;
    starred: boolean;
};

export async function getTasks(listId: number) {
    try {
        const res = await fetch(
            `http://localhost:3000/lists/${listId}/tasks`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem(
                        "token"
                    )}`,
                },
            }
        );
        const data = await res.json();
        return data
    } catch (err) {
        console.error(
            "Error fetching tasks:",
            err
        );
    }
}

export async function postTask(
    title: string,
    description: string,
    deadline: string,
    listId: number
) {
    try {
        const res = await fetch(
            `http://localhost:3000/lists/${listId}/tasks`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem(
                        "token"
                    )}`,
                    "Content-Type":
                        "application/json",
                },
                body: JSON.stringify({
                    title,
                    description,
                    deadline,
                }),
            }
        );

        const data =
            await res.json();

        return data;
    } catch (err) {
        console.error(
            "Error creating task:",
            err
        );
    }
}

export async function deleteTask( taskId: number) {
    try {
        const res = await fetch(
            `http://localhost:3000/tasks/${taskId}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem(
                        "token"
                    )}`,
                    "Content-Type":
                        "application/json",
                },
            }
        );
        const data =
            await res.json();

        return data;
    } catch (err) {
        console.error(
            "Error deleting task:",
            err
        );
    }
}

export async function editTask({ id, ...rest }: Partial<Task> & { id: number }) {
    try {
        const res = await fetch(
            `http://localhost:3000/tasks/${id}`,
            {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem(
                        "token"
                    )}`,
                    "Content-Type":
                        "application/json",
                },
                body: JSON.stringify({
                    ...rest
                }),
            });
        const data =
            await res.json();

        return data;
    } catch (err) {
        console.error(
            "Error editing task:",
            err
        );
    }
}