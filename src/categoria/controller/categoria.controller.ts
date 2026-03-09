import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { CategoriaService } from '../service/categoria.service';
import { Categoria } from '../entity/categoria.entity';
import { DeleteResult } from 'typeorm';
import { UpdateCategoriaDto } from '../dto/update-categoria.dto';
import { CreateCategoriaDto } from '../dto/create-categoria.dto';

@Controller('categoria')
export class CategoriaController {
  constructor(private readonly categoriaService: CategoriaService) { }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number): Promise<Categoria> {
    return this.categoriaService.findById(id);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(): Promise<Categoria[]> {
    return this.categoriaService.findAll();
  }

  @Get('nome/:nome')
  @HttpCode(HttpStatus.OK)
  findByNome(@Param('nome') nome: string): Promise<Categoria[]> {
    return this.categoriaService.findByNome(nome);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() categoria: CreateCategoriaDto): Promise<Categoria> {
    return this.categoriaService.create(categoria as Categoria);
  }

  @Put()
  @HttpCode(HttpStatus.OK)
  update(@Body() categoria: UpdateCategoriaDto): Promise<Categoria> {
    return this.categoriaService.update(categoria as Categoria);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.categoriaService.delete(id);
    return { message: 'A categoria foi deletada com sucesso!' };
  }
}
