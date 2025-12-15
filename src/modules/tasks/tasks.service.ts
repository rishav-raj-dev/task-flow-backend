import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskPriority } from 'src/entity/tasks.entity';
import { Users } from 'src/entity/users.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  async createTask(createTaskDto: CreateTaskDto, user: Users): Promise<Task> {
    console.log('Creating task for user:', user.user_id);
    const newTask = this.taskRepository.create({
      title: createTaskDto.title,
      description: createTaskDto.description || undefined,
      priority: createTaskDto.priority || TaskPriority.MEDIUM,
      deadline: createTaskDto.deadline ? new Date(createTaskDto.deadline) : undefined,
      completed: createTaskDto.completed || false,
      user_id: user.user_id,
    });

    return await this.taskRepository.save(newTask);
  }

  async getAllTasks(user: Users): Promise<Task[]> {
    return await this.taskRepository.find({ where: { user: { user_id: user.user_id } } });
  }

  async getTaskById(id: string, user: Users): Promise<Task> {
    const task = await this.taskRepository.findOne({ 
      where: { id, user: { user_id: user.user_id } } 
    });
    
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    
    return task;
  }

  async updateTask(id: string, updateTaskDto: UpdateTaskDto, user: Users): Promise<Task> {
    const task = await this.getTaskById(id, user);

    task.title = updateTaskDto.title || task.title;
    task.description = updateTaskDto.description !== undefined ? updateTaskDto.description : task.description;
    task.priority = updateTaskDto.priority || task.priority;
    task.deadline = updateTaskDto.deadline ? new Date(updateTaskDto.deadline) : task.deadline;
    task.completed = updateTaskDto.completed !== undefined ? updateTaskDto.completed : task.completed;

    return await this.taskRepository.save(task);
  }

  async deleteTask(id: string, user: Users): Promise<void> {
    const task = await this.getTaskById(id, user);
    await this.taskRepository.remove(task);
  }
}
