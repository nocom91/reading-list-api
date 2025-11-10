import { Module } from '@nestjs/common';
import { PrismaModule } from 'prisma/prisma.module';
import { ListModule } from './list/list.module';
import { BookModule } from './book/book.module';

@Module({
  imports: [PrismaModule, ListModule, BookModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
