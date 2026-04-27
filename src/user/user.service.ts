import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserService {
  constructor(@InjectRepository(User) private userRepo: Repository<User>) {}

  findAll(): Promise<User[]> {
    return this.userRepo.find();
  }

  findUser(id: number): Promise<User | null> {
    return this.userRepo.findOneBy({ id });
  }

  async updateUser(id: number, books: number[]): Promise<User | null> {
    await this.userRepo.update(id, { books });
    return this.userRepo.findOneBy({ id });
  }

  async createUser(id: number): Promise<User | null> {
    await this.userRepo.insert({ id, books: [] });
    return this.userRepo.findOneBy({ id });
  }
}
