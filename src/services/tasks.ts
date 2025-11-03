import { db } from "#database/index.js";
import { CreateTaskSchema, TaskStatus, UpdateTaskSchema } from "#schemas/tasks.js";

async function exists(id: string){
    return await db.tasks.has(id);
}

async function getTaskById(id: string){
    return await db.tasks.get(id); 
}

async function getAllTasks(){
    const data = db.tasks.all();
    return (await data).map(item => item.value);
}

async function createTask(data:CreateTaskSchema) {
    const createdAt = new Date();
    const id = createdAt.getTime().toString();
    const status: TaskStatus = "pending";
    return await db.tasks.set(id, { id, ...data, status, createdAt});
}

async function updateTask(id:string, data: UpdateTaskSchema) {
    const task = await getTaskById(id);
    return await db.tasks.set(id, { ...task, ...data});
}

async function deleteTask(id:string) {
    return await db.tasks.delete(id);
}

export const tasksService = {
    exists,
    getById: getTaskById,
    getAll: getAllTasks,
    create: createTask,
    update: updateTask,
    delete: deleteTask
};

tasksService
