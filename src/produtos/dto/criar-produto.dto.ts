import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsBoolean,
  Min,
} from 'class-validator';

import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

export class CriarProdutoDto {
  @ApiProperty({
    example: 'Tênis Nike Air Max',
    description: 'Nome do produto',
  })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({
    example: 'Tênis esportivo para corrida e uso diário',
    description: 'Descrição do produto',
  })
  @IsString()
  @IsNotEmpty()
  descricao: string;

  @ApiProperty({
    example: 499.90,
    description: 'Preço do produto',
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  preco: number;

  @ApiProperty({
    example: 'CALÇADOS',
    description: 'Categoria do produto',
  })
  @IsString()
  @IsNotEmpty()
  categoria: string;

  @ApiPropertyOptional({
    example: 'Nike',
    description: 'Marca do produto',
  })
  @IsOptional()
  @IsString()
  marca?: string;

  @ApiProperty({
    example: 'https://exemplo.com/tenis-nike.jpg',
    description: 'URL da imagem do produto',
  })
  @IsString()
  @IsNotEmpty()
  imagem: string;

  @ApiPropertyOptional({
    example: 10,
    description: 'Quantidade disponível em estoque',
    minimum: 0,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  estoque?: number;

  @ApiPropertyOptional({
    example: true,
    description: 'Indica se o produto está ativo',
  })
  @IsOptional()
  @IsBoolean()
  ativo?: boolean;
}
