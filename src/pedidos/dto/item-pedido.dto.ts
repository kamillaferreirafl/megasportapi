import { ApiProperty } from '@nestjs/swagger';
import { IsMongoId, IsNumber, Min, IsInt } from 'class-validator';

export class ItemPedidoDto {
  @ApiProperty({
    example: '507f1f77bcf86cd799439011',
    description: 'ID do produto',
  })
  @IsMongoId()
  produto: string;

  @ApiProperty({ example: 2, description: 'Quantidade do produto' })
  @IsInt()
  @Min(1)
  quantidade: number;
}
