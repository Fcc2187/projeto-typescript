import { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import { ZodError } from "zod";

function handler(error: FastifyError, request: FastifyRequest, reply: FastifyReply) {
    if (error instanceof ZodError) {
        return reply.status(400).send({
            status: "error",
            message: "Validation error",
            issues: error.issues,
        });
    }

    return reply.status(500).send({
        status: "error",
        message: "Internal server error",
    });
}

export {handler as errorHandler};