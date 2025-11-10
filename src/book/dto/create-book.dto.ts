import { IsString, IsOptional, IsInt, MinLength } from 'class-validator';

export class CreateBookDto {
    @IsString()
    @MinLength(1)
    name: string;

    @IsString()
    @MinLength(1)
    author: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsInt()
    @IsOptional()
    listId?: number;
}