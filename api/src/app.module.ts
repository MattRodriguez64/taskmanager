import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksModule } from './tasks/tasks.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    // Relier NestJS à la DB
    // forRoot configure la connexion
    // databse : le nom du fichier
    // autoLoadEntities : charge les entités déclarées dans les modules
    // synchronize : créer la table automatiquement au démarrage du projet
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'tasks.sqlite',
      autoLoadEntities: true,
      synchronize: true,
    }), TasksModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
