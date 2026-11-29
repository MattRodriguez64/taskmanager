import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { Task } from './task';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  // On rend visible l'objet permettant d'acceder à la db
  imports: [TypeOrmModule.forFeature([Task])],
  providers: [TasksService],
  controllers: [TasksController]
})

export class TasksModule {}
