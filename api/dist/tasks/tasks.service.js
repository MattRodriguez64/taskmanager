"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
let TasksService = class TasksService {
    tasks = [
        { id: 1, title: "Tache 1", completed: false },
        { id: 2, title: "Tache 2", completed: true },
    ];
    nextId = 3;
    findAll() {
        return this.tasks;
    }
    create(title) {
        const task = { id: this.nextId, title, completed: false };
        this.nextId += 1;
        this.tasks.push(task);
        return task;
    }
    update(id, changes) {
        const task = this.tasks.find((item) => item.id === id);
        if (!task) {
            throw new common_1.NotFoundException('Tâche introuvable');
        }
        if (changes.title !== undefined) {
            task.title = changes.title;
        }
        if (changes.completed !== undefined) {
            task.completed = changes.completed;
        }
        return task;
    }
    remove(id) {
        const index = this.tasks.findIndex((item) => item.id === id);
        if (index === -1) {
            throw new common_1.NotFoundException('Tâche introuvable');
        }
        this.tasks.splice(index, 1);
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)()
], TasksService);
//# sourceMappingURL=tasks.service.js.map