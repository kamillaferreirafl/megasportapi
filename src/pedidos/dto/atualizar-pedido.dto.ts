import { ApiProperty } from '@nestjs/swagger';
import { IsIn } from 'class-validator';

export class AtualizarPedidoDto {
  @ApiProperty({
    example: 'pago',
    enum: ['pendente', 'pago', 'enviado', 'entregue', 'cancelado'],
    description: 'Novo status do pedido',
  })
  @IsIn(['pendente', 'pago', 'enviado', 'entregue', 'cancelado'])
  status: string;
}
