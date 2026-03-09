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
import { ProdutoService } from '../service/produto.service';
import { Produto } from '../entity/produto.entity';
import { UpdateProdutoDto } from '../dto/update-produto.dto';
import { CreateProdutoDto } from '../dto/create-produto.dto';

@Controller('produto')
export class ProdutoController {
  constructor(private readonly produtoService: ProdutoService) {}

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  findById(@Param('id', ParseIntPipe) id: number): Promise<Produto> {
    return this.produtoService.findById(id);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(): Promise<Produto[]> {
    return this.produtoService.findAll();
  }

  @Get('nome/:nome')
  @HttpCode(HttpStatus.OK)
  findByNome(@Param('nome') nome: string): Promise<Produto[]> {
    return this.produtoService.findByNome(nome);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() produto: CreateProdutoDto): Promise<Produto> {
    return this.produtoService.create(produto as Produto);
  }

  @Put()
  @HttpCode(HttpStatus.OK)
  update(@Body() produto: UpdateProdutoDto): Promise<Produto> {
    return this.produtoService.update(produto as Produto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.produtoService.delete(id);
    return { message: 'O produto foi deletado com sucesso!' };
  }

  @Get('preco-maior-que/:value')
  @HttpCode(HttpStatus.OK)
  findPrecoMoreThan(
    @Param('value', ParseIntPipe) value: number,
  ): Promise<Produto[]> {
    return this.produtoService.findHigherPrice(value);
  }

  @Get('preco-menor-que/:value')
  @HttpCode(HttpStatus.OK)
  findPrecoLessThan(
    @Param('value', ParseIntPipe) value: number,
  ): Promise<Produto[]> {
    return this.produtoService.findLowerPrice(value);
  }
}
