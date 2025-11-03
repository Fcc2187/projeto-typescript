import { defineRoutes } from "#functions/utils.js";


export default defineRoutes( (app) => {
    app.get('/', async (req, rep) => {
        
        rep.status(200).send({
            message: 'Welcome to Fastify with TypeScript!'
        });
    });
} );