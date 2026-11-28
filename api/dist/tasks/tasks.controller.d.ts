import type { Task } from './task';
import { TasksService } from './tasks.service';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    findAll(): Task[];
    create(title: unknown): Task;
    update(id: number, title: unknown, completed: unknown): Task;
    remove(id: number): void;
    private readTitle;
}
