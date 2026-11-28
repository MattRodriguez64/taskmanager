import { Task } from './task';
export declare class TasksService {
    private readonly tasks;
    private nextId;
    findAll(): Task[];
    create(title: string): Task;
    update(id: number, changes: {
        title?: string;
        completed?: boolean;
    }): Task;
    remove(id: number): void;
}
