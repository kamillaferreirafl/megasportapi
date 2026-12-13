import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FiltrosProdutoDto {
  @ApiPropertyOptional({
    example: 'Nike',
    description: 'Busca produtos pelo nome',
  })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiPropertyOptional({
    example: 'CALÇADOS',
    description: 'Filtra produtos pela categoria',
  })
  @IsOptional()
  @IsString()
  categoria?: string;

  @ApiPropertyOptional({
    example: 'Nike',
    description: 'Filtra produtos pela marca',
  })
  @IsOptional()
  @IsString()
  marca?: string;
}
