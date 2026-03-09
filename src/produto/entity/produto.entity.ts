import { Transform, Type } from 'class-transformer';
import {
  IsEmpty,
  IsNotEmpty,
  IsNumber,
  IsUrl,
  Length,
  Min,
  MinDate,
  ValidateNested,
} from 'class-validator';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Categoria } from '../../categoria/entity/categoria.entity';

@Entity({ name: 'tb_produtos' })
export class Produto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 60, nullable: false })
  @IsNotEmpty({ message: 'O nome do produto é obrigatório' })
  @Length(4, 60, { message: 'O tamanho deve ser entre 4 e 60 caracteres.' })
  @Transform((param) => param.value.trim())
  nome: string;

  @Column('decimal', { precision: 6, nullable: false, scale: 2 })
  @IsNotEmpty({ message: 'O preço do produto é Obrigatório' })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'O preço deve ter 2 casas decimais' },
  )
  @Min(0, { message: 'O preço não pode ser negativo' })
  @Type(() => Number)
  preco: number;

  @Column('date', { nullable: false })
  @MinDate(new Date(), { message: 'A validade precisa ser uma data futura' })
  @Type(() => Date)
  dataValidade: Date;

  @Column('int', { nullable: true, default: 0 })
  @Min(0, { message: 'A quantidade não pode ser negativa' })
  quantidade: number;

  @Column('varchar', { length: 255, nullable: true })
  @IsUrl()
  imgUrl: string;

  @Type(() => Categoria)
  @ValidateNested()
  @ManyToOne(() => Categoria, (categoria) => categoria.produtos, {
    onDelete: 'CASCADE',
  })
  categoria: Categoria;
}
