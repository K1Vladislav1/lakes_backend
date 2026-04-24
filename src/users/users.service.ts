import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, User } from '../generated/prisma/client.js';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Array<Pick<User, 'id' | 'login' | 'email' | 'avatarUrl' | 'role' | 'isActive'>>> {
    return this.prisma.user.findMany({
      select: {
        id: true,
        login: true,
        email: true,
        avatarUrl: true,
        role: true,
        isActive: true,
      },
      orderBy: {
        login: 'asc',
      },
    });
  }

  async findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  async findByLogin(login: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { login },
    });
  }

 async findByEmail(email: string) {
  return this.prisma.user.findUnique({
    where: { email },
  });
}

  async create(data: Prisma.UserCreateInput | CreateUserDto): Promise<User> {
    return this.prisma.user.create({
      data: {
        login: data.login,
        email: data.email,
        password: data.password,
        avatarUrl: data.avatarUrl,
        role: data.role ?? 'CLIENT',
        isActive: data.isActive ?? true,
      },
    });
  }

  async update(id: string, data: UpdateUserDto): Promise<User> {
    const password = data.password
      ? await bcrypt.hash(data.password, 10)
      : undefined;

    return this.prisma.user.update({
      where: { id },
      data: {
        ...(data.login !== undefined && { login: data.login }),
        ...(data.email !== undefined && { email: data.email }),
        ...(password !== undefined && { password }),
        ...(data.avatarUrl !== undefined && { avatarUrl: data.avatarUrl }),
        ...(data.role !== undefined && { role: data.role }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
      },
    });
  }

  async block(id: string): Promise<User> {
    return this.prisma.user.update({
      where: { id },
      data: {
        isActive: false,
      },
    });
  }

  async unblock(id: string): Promise<User> {
    return this.prisma.user.update({
      where: { id },
      data: {
        isActive: true,
      },
    });
  }

  async remove(id: string): Promise<User> {
    return this.prisma.user.delete({
      where: { id },
    });
  }
}
