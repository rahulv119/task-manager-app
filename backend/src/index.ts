import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import cors from "cors";

import { eq, and } from "drizzle-orm";

import { db } from "./db/index.js";

import {
    users,
    tasks,
    lists,
} from "./db/schema.js";

const app = express();

app.use(cors());

app.use(express.json());

const JWT_SECRET = "secret";

async function auth(req: any, res: any, next: any) {
    try {
        const token =
            req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "No token",
            });
        }
        const decoded: any = jwt.verify(
            token,
            JWT_SECRET
        );
        req.userId = decoded.userId;
        next();
    } catch {
        return res.status(401).json({
            message: "Invalid token",
        });
    }
}
app.post("/signup", async (req, res) => {
    try {
        const {
            username,
            password,
        } = req.body;

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const newUser =
            await db
                .insert(users)
                .values({
                    username,
                    password:
                        hashedPassword,
                })
                .returning();

        await db.insert(lists).values({
            title: "My Tasks",
            userId: newUser[0].id,
        });

        res.json({
            message:
                "User created",
        });
    } catch {
        res.status(500).json({
            message:
                "Signup failed",
        });
    }
});
app.post("/login", async (req, res) => {
    try {
        const {
            username,
            password,
        } = req.body;
        const found = await db
            .select()
            .from(users)
            .where(eq(users.username, username));
        if (found.length === 0) {
            return res.status(400).json({
                message: "User not found",
            });
        }
        const user = found[0];
        const valid =
            await bcrypt.compare(
                password,
                user.password
            );
        if (!valid) {
            return res.status(400).json({
                message: "Wrong password",
            });
        }
        const token = jwt.sign(
            {
                userId: user.id,
            },
            JWT_SECRET
        );
        res.json({
            token,
        });
    } catch {
        res.status(500).json({
            message: "Login failed",
        });
    }
});
app.post("/lists", auth, async (req: any, res) => {
    try {
        const { title } = req.body;

        await db.insert(lists).values({
            title,
            userId: req.userId,
        });

        res.json({
            message: "List created",
        });
    } catch {
        res.status(500).json({
            message: "Failed creating list",
        });
    }
});

app.get("/lists", auth, async (req: any, res) => {
    try {
        const userLists = await db
            .select()
            .from(lists)
            .where(eq(lists.userId, req.userId));

        res.json(userLists);
    } catch {
        res.status(500).json({
            message: "Failed fetching lists",
        });
    }
});
app.delete(
    "/lists/:id",
    auth,
    async (req: any, res) => {
        try {
            const id = Number(
                req.params.id
            );

            const list =
                await db
                    .select()
                    .from(lists)
                    .where(
                        and(
                            eq(
                                lists.id,
                                id
                            ),
                            eq(
                                lists.userId,
                                req.userId
                            )
                        )
                    );

            if (
                list.length === 0
            ) {
                return res
                    .status(404)
                    .json({
                        message:
                            "List not found",
                    });
            }

            if (
                list[0].title ===
                "My Tasks"
            ) {
                return res
                    .status(400)
                    .json({
                        message:
                            "Default list cannot be deleted",
                    });
            }

            await db
                .delete(lists)
                .where(
                    and(
                        eq(
                            lists.id,
                            id
                        ),
                        eq(
                            lists.userId,
                            req.userId
                        )
                    )
                );

            res.json({
                message:
                    "List deleted",
            });
        } catch {
            res.status(500).json({
                message:
                    "Failed deleting list",
            });
        }
    }
);
app.post(
    "/lists/:id/tasks",
    auth,
    async (req: any, res) => {
        try {
            const {
                title,
                description,
                deadline,
            } = req.body;

            const listId = Number(
                req.params.id
            );

            console.log(req.body);
            console.log(listId);
            console.log(req.userId);

            await db.insert(tasks).values({
                title,
                description,
                deadline,
                starred: false,
                completed: false,
                listId,
                userId: req.userId,
            });

            res.json({
                message:
                    "Task created",
            });
        } catch (err) {
            console.error(err);

            res.status(500).json({
                message:
                    "Failed creating task",
                error: String(err),
            });
        }
    }
);
app.get(
    "/lists/:id/tasks",
    auth,
    async (req: any, res) => {
        try {
            const listId =
                Number(req.params.id);

            const listTasks = await db
                .select()
                .from(tasks)
                .where(
                    and(
                        eq(tasks.listId, listId),
                        eq(tasks.userId, req.userId)
                    )
                );

            res.json(listTasks);
        } catch {
            res.status(500).json({
                message: "Failed fetching tasks",
            });
        }
    }
);
app.put(
    "/tasks/:id",
    auth,
    async (req: any, res) => {
        try {
            const id =
                Number(req.params.id);

            const {
                title,
                deadline,
                starred,
                completed,
            } = req.body;

            await db
                .update(tasks)
                .set({
                    title,
                    deadline,
                    starred,
                    completed,
                })
                .where(
                    and(
                        eq(tasks.id, id),
                        eq(tasks.userId, req.userId)
                    )
                );

            res.json({
                message: "Task updated",
            });
        } catch {
            res.status(500).json({
                message: "Failed updating task",
            });
        }
    }
);
app.delete(
    "/tasks/:id",
    auth,
    async (req: any, res) => {
        try {
            const id =
                Number(req.params.id);

            await db
                .delete(tasks)
                .where(
                    and(
                        eq(tasks.id, id),
                        eq(tasks.userId, req.userId)
                    )
                );

            res.json({
                message: "Task deleted",
            });
        } catch {
            res.status(500).json({
                message: "Failed deleting task",
            });
        }
    }
);
app.listen(3000, () => {
    console.log("Server running");
});