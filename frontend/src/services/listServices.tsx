export async function getLists() {
    try {
        const res = await fetch(
            "http://localhost:3000/lists",
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem(
                        "token"
                    )}`,
                },
            }
        );

        if (!res.ok) {
            throw new Error(
                "Failed fetching lists"
            );
        }

        const data =
            await res.json();

        return data;
    } catch (err) {
        console.error(
            "Error fetching lists:",
            err
        );
    }
}

export async function postList(
    title: string
) {
    try {
        const res = await fetch(
            "http://localhost:3000/lists",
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
                }),
            }
        );

        if (!res.ok) {
            throw new Error(
                "Failed creating list"
            );
        }

        const data =
            await res.json();

        return data;
    } catch (err) {
        console.error(
            "Error creating list:",
            err
        );
    }
}