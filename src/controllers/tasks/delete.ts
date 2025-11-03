import { FastifyRequest, FastifyReply } from "fastify";
import { tasksService } from "#services/tasks.js";
import { notFoundTask } from "#controllers/tasks/helpers.js";

interface DeleteRoute {
    Params: { id: string };
}

async function controller(request: FastifyRequest<DeleteRoute>, reply: FastifyReply) {
    const { id } = request.params;
    const exists = await tasksService.exists(id);
    if (!exists) {
        return notFoundTask(id, reply);
    }
    await tasksService.delete(id);
    return reply.status(200).send({
        status: "success",
        message: `Task with id ${id} has been deleted`,
    });
}

export {controller as deleteTaskController};