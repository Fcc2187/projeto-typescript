import { defineRoutes } from "#functions/utils.js";
import { createTaskController } from "#controllers/tasks/create.js";
import { getAllTasksController, getByIdTasksController } from "#controllers/tasks/get.js";
import { updateTaskController } from "#controllers/tasks/update.js";
import { deleteTaskController } from "#controllers/tasks/delete.js";

export default defineRoutes( (app) => {
    app.post("/",createTaskController);
    app.get("/", getAllTasksController);
    app.get("/:id", getByIdTasksController);
    app.patch("/:id", updateTaskController);
    app.delete("/:id", deleteTaskController);
});