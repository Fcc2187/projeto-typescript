import { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { CreateTaskSchema } from "#schemas/tasks.js";
import { tasksService } from "#services/tasks.js";

const schema = z.object({
    name: z.string().min(3),
}) satisfies z.ZodType<CreateTaskSchema>;

async function controller(request: FastifyRequest, reply: FastifyReply) {
    const data = schema.parse(request.body);

    const newTask = await tasksService.create(data);

    return reply.status(201).send({
        status: "success",
        data: newTask,
    });
}

export {controller as createTaskController};
