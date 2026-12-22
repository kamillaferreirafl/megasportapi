import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type PedidoDocument = HydratedDocument<Pedido>;

@Schema({ _id: false })
export class ItemPedido {
  @Prop({ type: Types.ObjectId, ref: 'Produto', required: true })
  produto: Types.ObjectId;

  @Prop({ required: true, min: 1 })
  quantidade: number;

  @Prop({ required: true, min: 0 })
  precoUnitario: number;
}

export const ItemPedidoSchema = SchemaFactory.createForClass(ItemPedido);

@Schema({ timestamps: true })
export class Pedido {
  @Prop({ type: Types.ObjectId, ref: 'Usuario', required: true })
  usuario: Types.ObjectId;

  @Prop({ type: [ItemPedidoSchema], required: true })
  itens: ItemPedido[];

  @Prop({ required: true, min: 0 })
  valorTotal: number;

  @Prop({
    type: String,
    enum: ['pendente', 'pago', 'enviado', 'entregue', 'cancelado'],
    default: 'pendente',
  })
  status: string;
}

export const PedidoSchema = SchemaFactory.createForClass(Pedido);
