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
      where: { user_name: createAuthDto.user_name },
    });
    if (existingUser) {
      throw new ConflictException(`Users with email ${createAuthDto.user_name} already exists`);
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
      "user_name": newUser.user_name, 
    }
  }
  async login(user_name: string, password: string) {
    const user = await this.userRepository.findOne({ where: { user_name } });
    if (!user) {
      throw new UnauthorizedException('Invalid Username or Password');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid Username or Password');
    }
    // Generate a JWT token
    const payload = { sub: user.user_id, user_name: user.user_name };
    const token = await this.jwtService.signAsync(payload);
    let res = {
      user_name: user.user_name,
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