import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './task';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

// Injectable() permet à NestJS de fournir le service au Controller
@Injectable()
export class TasksService {
    // indique à TypeScript que le tableau est crée à l'initialisation
    // on peut utiliser les méthodes dessus, mais on peut pas le reset = []
    constructor(
        // Demande à NestJS de fournir le repository/table de Task
        @InjectRepository(Task)
        private readonly tasks: Repository<Task>,
    ) {}
    // private readonly tasks: Task[] = [
    //     { id: 1, title: "Tache 1", completed: false },
    //     { id: 2, title: "Tache 2", completed: true },
    // ];

    // private nextId = 3;

    // Promise représente une Task qui sera disponible après l'opération en DB
    findAll() : Promise<Task[]> {
        return this.tasks.find({ order: { id: 'ASC'} });
    }

    create(title: string) : Promise<Task> {
        // Méthode pour créer une tâche, 
        // Id calculé, titre donné et par défaut non compétée
        // Création de l'objet
        const task = this.tasks.create({ title, completed: false });
        // const task: Task = { id: this.nextId, title, completed:false };
        // this.nextId += 1;
        // // Ajoute la tâche à la fin du tableau
        // this.tasks.push(task);
        // return task;
        // Sauvegarde en DB de l'objet crée
        return this.tasks.save(task);
    }

    // le '?' indique que le champ est facultatif, nullable
    // Méthode Asynchrone
    async update(id: number, changes: {title?: string, completed?: boolean}) : Promise<Task> {
        // Cherche les tâches dans le tableau tasks
        // on examine les tâches une par une
        // Await, on attend le résultat de la fonction avant de poursuivre
        await this.tasks.update(id, changes);

        const task = await this.tasks.findOneBy({ id });
        // const task = this.tasks.find((item) => item.id === id);
        if(!task) {
            throw new NotFoundException('Tâche introuvable');
        }

        // On vérifie si une valeur à été fournie
        // if(changes.title !== undefined) {
        //     task.title = changes.title;
        // }

        // if(changes.completed !== undefined) {
        //     task.completed = changes.completed;
        // }

        return task;
    }

    async remove(id: number) : Promise<void> {
        // Cherche la position dans le tableau, renvoie -1 si introuvable
        const result = await this.tasks.delete(id);
        // const index = this.tasks.findIndex((item) => item.id === id);
        // if(index === -1) {
        //     throw new NotFoundException('Tâche introuvable');
        // }
        // // splice(index, 1) : retire 1 élément à la position trouvée
        // this.tasks.splice(index, 1);
        if(result.affected === 0) {
            throw new NotFoundException('Tâche introuvable');
        }
    }
}
