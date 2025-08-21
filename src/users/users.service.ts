import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UpdateUserDto } from 'src/users/dto/update-user.dto';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private UserRepository: Repository<User>,
  ) {}

  findAll(): Promise<User[]> {
    return this.UserRepository.find();
  }

  findOne(id: number): Promise<User | null> {
    return this.UserRepository.findOneBy({ id });
  }

  findByEmail(email: string) {
    return this.UserRepository.findOne({ where: { email } });
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    const user = this.UserRepository.create(createUserDto);
    return await this.UserRepository.save(user);
  }

  async updateStatus(userId: number, status: string): Promise<User> {
    const user = await this.UserRepository.findOneBy({ id: userId });
    if (!user) throw new NotFoundException(`User ${userId} not found`);
    user.status = status;
    return await this.UserRepository.save(user);
  }

  async update(updateUserDto: UpdateUserDto, id: number): Promise<User> {
    const user = await this.UserRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found.`);
    }

    user.first_name = updateUserDto.first_name ?? user.first_name;
    user.last_name = updateUserDto.last_name ?? user.last_name;
    user.phone = updateUserDto.phone ?? user.phone;
    user.email = updateUserDto.email ?? user.email;
    user.password = updateUserDto.password ?? user.password;

    return await this.UserRepository.save(user);
  }

  async delete(id: number): Promise<void> {
    await this.UserRepository.delete(id);
  }

  async pagination(page: number = 1, limit: number = 10): Promise<User[]> {
    const skip = (page - 1) * limit;
    return this.UserRepository.find({
      take: limit,
      skip: skip,
    });
  }
}
