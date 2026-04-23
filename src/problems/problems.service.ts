import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { ProblemSeverity, ProblemStatus } from '../generated/prisma/client.js';
import { CreateProblemDto } from './dto/create-problem.dto';
import { UpdateProblemDto } from './dto/update-problem.dto';

type ProblemFilter = {
  waterBodyId?: string;
  status?: ProblemStatus;
  severity?: ProblemSeverity;
};

@Injectable()
export class ProblemsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, data: CreateProblemDto) {
    const waterBody = await this.prisma.waterBody.findUnique({ where: { id: data.waterBodyId } });
    if (!waterBody) {
      throw new NotFoundException(`Водоем с ID ${data.waterBodyId} не найден`);
    }

    return this.prisma.waterBodyProblem.create({
      data: {
        ...data,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            login: true,
            email: true,
          },
        },
        waterBody: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async findAll(filters?: ProblemFilter) {
    return this.prisma.waterBodyProblem.findMany({
      where: {
        ...(filters?.waterBodyId ? { waterBodyId: filters.waterBodyId } : {}),
        ...(filters?.status ? { status: filters.status } : {}),
        ...(filters?.severity ? { severity: filters.severity } : {}),
      },
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        user: {
          select: {
            id: true,
            login: true,
          },
        },
        waterBody: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const problem = await this.prisma.waterBodyProblem.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            login: true,
          },
        },
        waterBody: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!problem) {
      throw new NotFoundException(`Жалоба с ID ${id} не найдена`);
    }

    return problem;
  }

  async update(id: string, data: UpdateProblemDto) {
    const problem = await this.prisma.waterBodyProblem.findUnique({ where: { id } });
    if (!problem) {
      throw new NotFoundException(`Жалоба с ID ${id} не найдена`);
    }

    return this.prisma.waterBodyProblem.update({
      where: { id },
      data: {
        ...(data.title !== undefined ? { title: data.title } : {}),
        ...(data.description !== undefined ? { description: data.description } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
        ...(data.severity !== undefined ? { severity: data.severity } : {}),
        ...(data.moderationNote !== undefined ? { moderationNote: data.moderationNote } : {}),
      },
      include: {
        user: {
          select: {
            id: true,
            login: true,
          },
        },
        waterBody: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    const problem = await this.prisma.waterBodyProblem.findUnique({ where: { id } });
    if (!problem) {
      throw new NotFoundException(`Жалоба с ID ${id} не найдена`);
    }

    return this.prisma.waterBodyProblem.delete({
      where: { id },
    });
  }
}
