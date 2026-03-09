import { Transform, Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsUrl,
  Length,
  Min,
  MinDate,
  ValidateNested,
} from 'class-validator';
import { CreateCategoriaDto } from '../../categoria/dto/create-categoria.dto';

export class CreateProdutoDto {
  @IsNotEmpty({ message: 'O nome do produto é obrigatório' })
  @Length(4, 60, { message: 'O tamanho deve ser entre 4 e 60 caracteres.' })
  @Transform(({ value }) => value?.trim())
  nome: string;

  @IsNotEmpty({ message: 'O preço do produto é Obrigatório' })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'O preço deve ter 2 casas decimais' },
  )
  @Min(0, { message: 'O preço não pode ser negativo' })
  @Type(() => Number)
  preco: number;

  @IsNotEmpty({ message: 'A validade é obrigatória' })
  @MinDate(new Date(), { message: 'A validade precisa ser uma data futura' })
  @Type(() => Date)
  dataValidade: Date;

  @IsOptional()
  @IsNumber({}, { message: 'A quantidade deve ser um número' })
  @Min(0, { message: 'A quantidade não pode ser negativa' })
  quantidade: number;

  @IsOptional()
  @IsUrl({}, { message: 'A URL da imagem deve ser válida' })
  imgUrl: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => CreateCategoriaDto)
  categoria: CreateCategoriaDto;
}
