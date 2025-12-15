import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { Users } from 'src/entity/users.entity' // Make sure User entity is imported
import { JwtModule } from '@nestjs/jwt';
import { jwtConfig } from 'src/config/jwt.config';

@Module({
  imports: [JwtModule.register(jwtConfig), TypeOrmModule.forFeature([Users])], // Assuming User entity is defined
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}