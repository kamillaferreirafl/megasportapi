import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';

import { PedidosService } from './pedidos.service';
import { CriarPedidoDto } from './dto/criar-pedido.dto';
import { AtualizarPedidoDto } from './dto/atualizar-pedido.dto';

@ApiTags('Pedidos')
@Controller('pedidos')
export class PedidosController {
  constructor(
    private readonly pedidosService: PedidosService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos os pedidos' })
  listarTodos() {
    return this.pedidosService.listarTodos();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar pedido por ID' })
  @ApiParam({ name: 'id', description: 'Identificador do pedido' })
  buscarPorId(@Param('id') id: string) {
    return this.pedidosService.buscarPorId(id);
  }

  @Post()
  @ApiOperation({ summary: 'Criar pedido' })
  criar(@Body() dados: CriarPedidoDto) {
    return this.pedidosService.criar(dados);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar status do pedido' })
  @ApiParam({ name: 'id', description: 'Identificador do pedido' })
  atualizar(
    @Param('id') id: string,
    @Body() dados: AtualizarPedidoDto,
  ) {
    return this.pedidosService.atualizar(id, dados);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Excluir pedido' })
  @ApiParam({ name: 'id', description: 'Identificador do pedido' })
  excluir(@Param('id') id: string) {
    return this.pedidosService.excluir(id);
  }
}
