import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { PedidosController } from './pedidos.controller';
import { PedidosService } from './pedidos.service';

import { Pedido, PedidoSchema } from './schemas/pedido.schema';
import { Usuario, UsuarioSchema } from '../usuarios/schemas/usuario.schema';
import { Produto, ProdutoSchema } from '../produtos/schemas/produto.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Pedido.name, schema: PedidoSchema },
      { name: Usuario.name, schema: UsuarioSchema },
      { name: Produto.name, schema: ProdutoSchema },
    ]),
  ],
  controllers: [PedidosController],
  providers: [PedidosService],
})
export class PedidosModule {}
