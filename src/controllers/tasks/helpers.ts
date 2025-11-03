import {FastifyReply} from "fastify";

export function notFoundTask(id:string, reply: FastifyReply) {
    return reply.status(404).send({
        status: "error",
        message: `Task with id ${id} not found`,
    });
}