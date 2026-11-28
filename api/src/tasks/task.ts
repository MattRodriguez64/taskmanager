// Interface TypeScript
// Décrire ce qu'est une tâche 
// export rend visible cette tâche depuis les autres fichiers
export interface Task {
    id: number;
    title: string;
    completed: boolean;
}