import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';

import { ProdutosService } from './produtos.service';
import { CriarProdutoDto } from './dto/criar-produto.dto';
import { AtualizarProdutoDto } from './dto/atualizar-produto.dto';
import { FiltrosProdutoDto } from './dto/filtros-produto.dto';

@ApiTags('Produtos')
@Controller('produtos')
export class ProdutosController {
  constructor(
    private readonly produtosService: ProdutosService,
  ) {}

  // Listar e filtrar produtos
  @Get()
  @ApiOperation({
    summary: 'Listar e filtrar produtos',
    description: 'Retorna todos os produtos ou aplica filtros por nome, categoria e marca.',
  })
  @ApiQuery({ name: 'nome', required: false, example: 'Nike' })
  @ApiQuery({ name: 'categoria', required: false, example: 'CALÇADOS' })
  @ApiQuery({ name: 'marca', required: false, example: 'Nike' })
  listarTodos(@Query() filtros: FiltrosProdutoDto) {
    return this.produtosService.filtrar(filtros);
  }

  // Cadastrar um produto
  @Post()
  @ApiOperation({
    summary: 'Cadastrar produto',
    description: 'Cadastra um novo produto na MegaSport.',
  })
  criar(@Body() dados: CriarProdutoDto) {
    return this.produtosService.criar(dados);
  }

  // Atualizar um produto
  @Patch(':id')
  @ApiOperation({
    summary: 'Atualizar produto',
    description: 'Atualiza os dados de um produto pelo ID.',
  })
  @ApiParam({
    name: 'id',
    description: 'Identificador do produto',
    example: '6b1ef5d06d94302180b06a63',
  })
  atualizar(
    @Param('id') id: string,
    @Body() dados: AtualizarProdutoDto,
  ) {
    return this.produtosService.atualizar(id, dados);
  }

  // Excluir um produto
  @Delete(':id')
  @ApiOperation({
    summary: 'Excluir produto',
    description: 'Remove um produto pelo ID.',
  })
  @ApiParam({
    name: 'id',
    description: 'Identificador do produto',
    example: '6b1ef5d06d94302180b06a63',
  })
  excluir(@Param('id') id: string) {
    return this.produtosService.excluir(id);
  }
}
