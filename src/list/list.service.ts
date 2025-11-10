import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateListDto } from './dto/create-list.dto';
import { UpdateListDto } from './dto/update-list.dto';

@Injectable()
export class ListService {
  constructor(private prisma: PrismaService) { }

  async create(createListDto: CreateListDto) {
    const list = await this.prisma.list.create({
      data: createListDto
    });

    return list;
  }

  async findAll() {
    return await this.prisma.list.findMany({
      select: {
        id: true,
        name: true,
        description: true,
        books: true
      }
    });
  }

  async findOne(id: number) {
    const list = await this.prisma.list.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        books: true
      }
    });

    if (!list) {
      throw new NotFoundException(`List with ${id} not found!`);
    }

    return list;
  }

  async update(id: number, updateListDto: UpdateListDto) {
    const existingList = await this.findOne(id);

    if (!existingList) {
      throw new NotFoundException(`List with ${id} not found for update!`);
    }

    const updatedList = await this.prisma.list.update({
      where: { id },
      data: updateListDto,
      select: {
        id: true,
        name: true,
        description: true,
        books: true
      }
    });

    return updatedList;
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.list.delete({
      where: { id }
    });

    return `List with ${id} removed!`;
  }
}
