import { PartialType } from '@nestjs/mapped-types';
import { CreateProdutoDto } from './create-produto.dto';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class UpdateProdutoDto extends PartialType(CreateProdutoDto) {
  @IsNumber({}, { message: 'O ID deve ser um número' })
  @IsNotEmpty({ message: 'O ID é obrigatório' })
  id: number;
}
