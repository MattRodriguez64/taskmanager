import { 
    Controller, 
    Get, 
    Body, 
    Delete, 
    HttpCode, 
    Param, 
    ParseIntPipe, 
    Patch, 
    Post, 
    BadRequestException, } from '@nestjs/common';
import type { Task } from './task';
import { TasksService } from './tasks.service';

// Chemin d'accès ici /tasks
// Un même chemin peut couvrir plusieurs méthodes GET et POST peuvent 
// être accessible via la route /tasks
@Controller('tasks')
export class TasksController {
    constructor(private readonly tasksService : TasksService) {}

    // Méthode HTTP
    @Get()
    findAll() : Promise<Task[]> {
        return this.tasksService.findAll();
    }

    @Post() 
    create(@Body('title') title: unknown) : Promise<Task> {
        return this.tasksService.create(this.readTitle(title));
    }

    // On ajoute une partie variable au chemin : /tasks/3
    @Patch(':id')
    // Param() récupère l'id du chemin/url et le convertit en nombre
    // Body() récupère le title dans le payload/body de la requête
    // unknown oblige de vérifier la valeur avant de s'en servir comme du texte
    update(@Param('id', ParseIntPipe) id: number, @Body('title') title: unknown, @Body('completed') completed: unknown) : Promise<Task> {
        if(title === undefined && completed === undefined) {
            throw new BadRequestException('Indique un titre et un état');
        }

        if(completed !== undefined && typeof completed !== 'boolean') {
            throw new BadRequestException('Completed doit être true ou false');
        }

        // Opérateur ternaire sur title
        return this.tasksService.update(id, {title: title === undefined ? undefined : this.readTitle(title),
            completed,
        });
    }

    @Delete(':id')
    @HttpCode(204)
    remove(@Param('id', ParseIntPipe) id: number) : Promise<void> {
        return this.tasksService.remove(id);
    }

    private readTitle(title: unknown) : string {
        // trim : enlève les espaces avant et après
        if(typeof title !== 'string' || title.trim() === '') {
            throw new BadRequestException('Le titre doit contenir du texte');
        }
        return title.trim();
    }
}
