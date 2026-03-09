import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Categoria } from '../entity/categoria.entity';
import { DeleteResult, ILike, Repository } from 'typeorm';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>,
  ) { }

  async findByNome(nome: string): Promise<Categoria[]> {
    return this.categoriaRepository.find({
      where: { nome: ILike(`%${nome}%`) },
    });
  }

  async findById(id: number): Promise<Categoria> {
    const resultado = await this.categoriaRepository.findOne({ where: { id } });

    if (resultado == null) {
      throw new HttpException('Usuário não encontrado', HttpStatus.NOT_FOUND);
    }

    return resultado;
  }

  findAll(): Promise<Categoria[]> {
    return this.categoriaRepository.find();
  }

  create(categoria: Categoria): Promise<Categoria> {
    return this.categoriaRepository.save(categoria);
  }

  async update(categoria: Categoria): Promise<Categoria> {
    const registro = await this.categoriaRepository.preload(categoria);
    if (!registro) {
      throw new HttpException('Categoria não encontrada', HttpStatus.NOT_FOUND);
    }
    return this.categoriaRepository.save(registro);
  }

  async delete(id: number): Promise<DeleteResult> {
    await this.findById(id);
    return this.categoriaRepository.delete(id);
  }
}
