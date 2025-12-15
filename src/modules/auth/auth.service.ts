import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { Users } from 'src/entity/users.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Users)
    private readonly userRepository: Repository<Users>,
    private jwtService: JwtService,
  ) {}
  async create(createAuthDto: CreateAuthDto) {
    const existingUser = await this.userRepository.findOne({
      where: { username: createAuthDto.username },
    });
    if (existingUser) {
      throw new ConflictException(`Users with email ${createAuthDto.username} already exists`);
    }
    if (!createAuthDto.password) {
      throw new ConflictException('Password is required');
    }
    // Hash the password before saving (assuming you have a hashing function)
    const hashedPassword = await bcrypt.hash(createAuthDto.password, 10);
    const newUser = this.userRepository.create({
      ...createAuthDto,
      password: hashedPassword,
    });
    await this.userRepository.save(newUser);
    return {
      "username": newUser.username, 
    }
  }
  async login(username: string, password: string) {
    const user = await this.userRepository.findOne({ where: { username } });
    if (!user) {
      throw new UnauthorizedException('Invalid Username or Password');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid Username or Password');
    }
    // Generate a JWT token
    const payload = { user_id: user.user_id, username: user.username };
    const token = await this.jwtService.signAsync(payload);
    let res = {
      username: user.username,
      user_id: user.user_id,
      token: token,
    };
    return res;
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}