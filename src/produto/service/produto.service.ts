import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Produto } from '../entity/produto.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, ILike, LessThan, MoreThan, Repository } from 'typeorm';

@Injectable()
export class ProdutoService {
  constructor(
    @InjectRepository(Produto) private produtoRepository: Repository<Produto>,
  ) { }

  async findByNome(nome: string): Promise<Produto[]> {
    return this.produtoRepository.find({
      where: { nome: ILike(`%${nome}%`) },
      relations: { categoria: true },
    });
  }

  async findById(id: number): Promise<Produto> {
    const resultado = await this.produtoRepository.findOne({
      where: { id },
      relations: { categoria: true },
    });
    if (resultado == null) {
      throw new HttpException('Produto não encontrado', HttpStatus.NOT_FOUND);
    }
    return resultado;
  }

  async findAll(): Promise<Produto[]> {
    return this.produtoRepository.find({ relations: { categoria: true } });
  }

  async create(produto: Produto): Promise<Produto> {
    return this.produtoRepository.save(produto);
  }

  async update(produto: Produto): Promise<Produto> {
    const registro = await this.produtoRepository.preload(produto);
    if (!registro) {
      throw new HttpException('Produto não encontrado', HttpStatus.NOT_FOUND);
    }
    return this.produtoRepository.save(registro);
  }

  async delete(id: number): Promise<DeleteResult> {
    await this.findById(id);
    return this.produtoRepository.delete(id);
  }

  async findHigherPrice(value: number): Promise<Produto[]> {
    const resultado = await this.produtoRepository.find({
      where: { preco: MoreThan(value) },
      relations: { categoria: true },
      order: { preco: 'ASC' },
    });
    return resultado;
  }
  async findLowerPrice(value: number): Promise<Produto[]> {
    const resultado = await this.produtoRepository.find({
      where: { preco: LessThan(value) },
      relations: { categoria: true },
      order: { preco: 'DESC' },
    });
    return resultado;
  }
}
