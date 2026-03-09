import { Transform } from 'class-transformer';
import { IsNotEmpty, Length } from 'class-validator';

export class CreateCategoriaDto {
  @IsNotEmpty({ message: 'O nome é Obrigatório' })
  @Length(4, 60, {
    message: 'O nome da categoria deve ter entre 4 a 60 caracteres',
  })
  @Transform(({ value }) => value?.trim())
  nome: string;
}
