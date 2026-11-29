import { Task } from './task';
import { Repository } from 'typeorm';
export declare class TasksService {
    private readonly tasks;
    constructor(tasks: Repository<Task>);
    findAll(): Promise<Task[]>;
    create(title: string): Promise<Task>;
    update(id: number, changes: {
        title?: string;
        completed?: boolean;
    }): Promise<Task>;
    remove(id: number): Promise<void>;
}
