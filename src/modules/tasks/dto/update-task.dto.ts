import { IsString, IsEnum, IsOptional, IsBoolean, IsDateString } from 'class-validator';
import { TaskPriority } from 'src/entity/tasks.entity';

export class UpdateTaskDto {
    @IsString()
    @IsOptional()
    title?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsEnum(TaskPriority)
    @IsOptional()
    priority?: TaskPriority;

    @IsDateString()
    @IsOptional()
    deadline?: string;

    @IsBoolean()
    @IsOptional()
    completed?: boolean;
}
