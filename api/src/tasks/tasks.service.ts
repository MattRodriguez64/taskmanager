import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './task';

// Injectable() permet à NestJS de fournir le service au Controller
@Injectable()
export class TasksService {
    // indique à TypeScript que le tableau est crée à l'initialisation
    // on peut utiliser les méthodes dessus, mais on peut pas le reset = []
    private readonly tasks: Task[] = [
        { id: 1, title: "Tache 1", completed: false },
        { id: 2, title: "Tache 2", completed: true },
    ];

    private nextId = 3;

    findAll() : Task[] {
        return this.tasks;
    }

    create(title: string) : Task {
        // Méthode pour créer une tâche, 
        // Id calculé, titre donné et par défaut non compétée
        const task: Task = { id: this.nextId, title, completed:false };
        this.nextId += 1;
        // Ajoute la tâche à la fin du tableau
        this.tasks.push(task);
        return task;
    }

    // le '?' indique que le champ est facultatif, nullable
    update(id: number, changes: {title?: string, completed?: boolean}) : Task {
        // Cherche les tâches dans le tableau tasks
        // on examine les tâches une par une
        const task = this.tasks.find((item) => item.id === id);
        if(!task) {
            throw new NotFoundException('Tâche introuvable');
        }

        // On vérifie si une valeur à été fournie
        if(changes.title !== undefined) {
            task.title = changes.title;
        }

        if(changes.completed !== undefined) {
            task.completed = changes.completed;
        }

        return task;
    }

    remove(id: number) : void {
        // Cherche la position dans le tableau, renvoie -1 si introuvable
        const index = this.tasks.findIndex((item) => item.id === id);
        if(index === -1) {
            throw new NotFoundException('Tâche introuvable');
        }
        // splice(index, 1) : retire 1 élément à la position trouvée
        this.tasks.splice(index, 1);
    }
}
