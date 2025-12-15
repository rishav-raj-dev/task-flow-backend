import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { Task } from 'src/entity/tasks.entity';
import { Users } from 'src/entity/users.entity';
import { JwtModule } from '@nestjs/jwt';
import { jwtConfig } from 'src/config/jwt.config';

@Module({
  imports: [
    TypeOrmModule.forFeature([Task, Users]),
    JwtModule.register(jwtConfig),
  ],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
