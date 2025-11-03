import { taskStatus, UpdateTaskSchema } from "#schemas/tasks.js";
import { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { notFoundTask } from "./helpers.js";
import { tasksService } from "#services/tasks.js";

const schema = z.object({
    name: z.string().min(3).optional(),
    status: z.enum(taskStatus).optional(),
}).refine(
    ({ name, status }) => name !== undefined || status !== undefined,
    { message: "You must provide at least one field (name or status) to update." }
) satisfies z.ZodType<UpdateTaskSchema>;

interface UpdateRoute{
    Params: { id: string };
    Body: UpdateTaskSchema;
}

async function controller(request: FastifyRequest<UpdateRoute>, reply: FastifyReply) {
    const { id } = request.params;
    const exists = await tasksService.exists(id);

    if (!exists) {
        return notFoundTask(id, reply);
    }
    const data = schema.parse(request.body);
    const updatedTask = await tasksService.update(id, data);

    return reply.status(200).send({
        status: "success",
        data: updatedTask,
    });
}

export {controller as updateTaskController};