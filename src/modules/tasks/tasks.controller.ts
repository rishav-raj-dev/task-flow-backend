import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { JwtAuthGuard } from '../auth/guard/auth.guard';
import { Users } from 'src/entity/users.entity';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createTask(@Body() createTaskDto: CreateTaskDto, @Req() req: Request & { user?: Users }) {
    if (!req.user) {
      throw new Error('User not found in request');
    }
    console.log('User in request:', req.user);
    console.log('CreateTaskDto:', createTaskDto);
    return await this.tasksService.createTask(createTaskDto, req.user);
  }

  @Get()
  async getAllTasks(@Req() req: Request & { user?: Users }) {
    if (!req.user) {
      throw new Error('User not found in request');
    }
    return await this.tasksService.getAllTasks(req.user);
  }

  @Get(':id')
  async getTaskById(@Param('id') id: string, @Req() req: Request & { user?: Users }) {
    if (!req.user) {
      throw new Error('User not found in request');
    }
    return await this.tasksService.getTaskById(id, req.user);
  }

  @Put(':id')
  async updateTask(
    @Param('id') id: string,
    @Body() updateTaskDto: UpdateTaskDto,
    @Req() req: Request & { user?: Users }
  ) {
    if (!req.user) {
      throw new Error('User not found in request');
    }
    return await this.tasksService.updateTask(id, updateTaskDto, req.user);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteTask(@Param('id') id: string, @Req() req: Request & { user?: Users }) {
    if (!req.user) {
      throw new Error('User not found in request');
    }
    await this.tasksService.deleteTask(id, req.user);
  }
}
