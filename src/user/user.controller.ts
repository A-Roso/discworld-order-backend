import { Controller, Get, Param, Post, Put } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  findAll(): Promise<User[]> {
    return this.userService.findAll();
  }

  @Get(':id')
  findUser(@Param('id') id: string): Promise<User | null> {
    return this.userService.findUser(+id);
  }

  @Put(':id/:books')
  updateUser(
    @Param('id') id: string,
    @Param('books') books: string,
  ): Promise<User | null> {
    const bookIds = books.split(',').map(Number);
    return this.userService.updateUser(+id, bookIds);
  }

  @Post(':id')
  createUser(@Param('id') id: string): Promise<User | null> {
    return this.userService.createUser(+id);
  }
}
