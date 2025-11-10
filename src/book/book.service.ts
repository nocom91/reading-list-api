import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';

@Injectable()
export class BookService {
    constructor(private prisma: PrismaService) { }

    async findAll() {
        return this.prisma.book.findMany();
    }

    async findOne(id: number) {
        return this.prisma.book.findUnique({
            where: { id }
        });
    }

    async create(createBookDto: CreateBookDto) {
        return this.prisma.book.create({
            data: createBookDto
        });
    }
}