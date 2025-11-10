import { Module } from '@nestjs/common';
import { PrismaModule } from 'prisma/prisma.module';
import { ListModule } from './list/list.module';

@Module({
  imports: [PrismaModule, ListModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
