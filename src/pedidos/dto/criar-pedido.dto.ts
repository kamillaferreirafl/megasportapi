import { ApiProperty } from '@nestjs/swagger';
import {
  IsMongoId,
  IsArray,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ItemPedidoDto } from './item-pedido.dto';

export class CriarPedidoDto {
  @ApiProperty({
    example: '507f1f77bcf86cd799439011',
    description: 'ID do usuário responsável pelo pedido',
  })
  @IsMongoId()
  usuario: string;

  @ApiProperty({
    type: [ItemPedidoDto],
    description: 'Produtos e quantidades do pedido',
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ItemPedidoDto)
  itens: ItemPedidoDto[];
}
