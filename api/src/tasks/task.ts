// Interface TypeScript
// Décrire ce qu'est une tâche 
// export rend visible cette tâche depuis les autres fichiers
// OLD : 
// export interface Task {
//     id: number;
//     title: string;
//     completed: boolean;
// }
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
// On pass d'une interface à une entité
// TypeORM va lire cette classe pour savoir comment organiser sa table en db
// Associe la classe Task à la table tasks
@Entity('tasks')
export class Task {
    // Génération unique à chaque création
    // le '!' indique à typeScript que le champ sera disponible plus tard
    // il sera donné lors de l'enregistrement en DB
    @PrimaryGeneratedColumn()
    id!: number;

    // décrit le champ comme une colonne avec un type
    @Column({ type: 'text' })
    title: string;

    // On met une valeur par défaut
    @Column({ type: 'boolean', default: false })
    completed: boolean;
}