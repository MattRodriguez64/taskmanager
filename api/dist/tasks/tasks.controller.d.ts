import type { Task } from './task';
import { TasksService } from './tasks.service';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    findAll(): Promise<Task[]>;
    create(title: unknown): Promise<Task>;
    update(id: number, title: unknown, completed: unknown): Promise<Task>;
    remove(id: number): Promise<void>;
    private readTitle;
}
