export const taskStatus = ['pending', 'in-progress', 'completed'] as const;

export type TaskStatus = typeof taskStatus[number];

export interface TaskSchema {
    id: string;
    name: string;
    status: TaskStatus;
    createdAt: string;
}

export type CreateTaskSchema = Omit<TaskSchema, 'id' | 'createdAt' | 'status'>; // status will default to 'pending'

export type UpdateTaskSchema = Partial<Omit<TaskSchema, 'id' | 'createdAt'>>; // id and createdAt cannot be updated
