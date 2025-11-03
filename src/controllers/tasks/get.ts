import { FastifyRequest, FastifyReply } from "fastify";
import { tasksService } from "#services/tasks.js";
import { notFoundTask } from "#controllers/tasks/helpers.js";

async function getAll(request: FastifyRequest, reply: FastifyReply) {
    const tasks = await tasksService.getAll();
    return reply.status(200).send({
        status: "success",
        data: tasks,
    });
}

async function getById(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const task = await tasksService.getById(id);
    if (!task) {
        return notFoundTask(id, reply);
    }

    return reply.status(200).send({
        status: "success",
        data: task,
    });
}

export {getAll as getAllTasksController};
export {getById as getByIdTasksController};