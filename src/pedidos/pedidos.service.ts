import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Pedido, PedidoDocument } from './schemas/pedido.schema';
import { Usuario, UsuarioDocument } from '../usuarios/schemas/usuario.schema';
import { Produto, ProdutoDocument } from '../produtos/schemas/produto.schema';

import { CriarPedidoDto } from './dto/criar-pedido.dto';
import { AtualizarPedidoDto } from './dto/atualizar-pedido.dto';

@Injectable()
export class PedidosService {
  constructor(
    @InjectModel(Pedido.name)
    private readonly pedidoModel: Model<PedidoDocument>,

    @InjectModel(Usuario.name)
    private readonly usuarioModel: Model<UsuarioDocument>,

    @InjectModel(Produto.name)
    private readonly produtoModel: Model<ProdutoDocument>,
  ) {}

  async listarTodos(): Promise<any[]> {
    return this.pedidoModel
      .find()
      .populate('usuario', 'nome email')
      .populate('itens.produto', 'nome marca preco imagem')
      .exec();
  }

  async buscarPorId(id: string): Promise<any> {
    const pedido = await this.pedidoModel
      .findById(id)
      .populate('usuario', 'nome email')
      .populate('itens.produto', 'nome marca preco imagem')
      .exec();

    if (!pedido) {
      throw new NotFoundException('Pedido não encontrado.');
    }

    return pedido;
  }

  private async devolverEstoque(itens: any[]): Promise<void> {
    for (const item of itens) {
      await this.produtoModel.updateOne(
        { _id: item.produto },
        { $inc: { estoque: item.quantidade } },
      ).exec();
    }
  }

  async criar(dados: CriarPedidoDto): Promise<any> {
    const usuario = await this.usuarioModel
      .findById(dados.usuario)
      .exec();

    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    const itensPedido = [];

    for (const item of dados.itens) {
      const produto = await this.produtoModel.findOneAndUpdate(
        {
          _id: item.produto,
          ativo: true,
          estoque: { $gte: item.quantidade },
        },
        {
          $inc: { estoque: -item.quantidade },
        },
        { new: true },
      ).exec();

      if (!produto) {
        await this.devolverEstoque(itensPedido);

        const existente = await this.produtoModel
          .findById(item.produto)
          .exec();

        if (!existente) {
          throw new NotFoundException('Produto não encontrado.');
        }

        if (!existente.ativo) {
          throw new BadRequestException(
            `O produto ${existente.nome} está inativo.`,
          );
        }

        throw new BadRequestException(
          `Estoque insuficiente para o produto ${existente.nome}.`,
        );
      }

      itensPedido.push({
        produto: produto._id,
        quantidade: item.quantidade,
        precoUnitario: produto.preco,
      });
    }

    const valorTotal = itensPedido.reduce(
      (total, item) => total + item.precoUnitario * item.quantidade,
      0,
    );

    try {
      const novoPedido = new this.pedidoModel({
        usuario: usuario._id,
        itens: itensPedido,
        valorTotal,
        status: 'pendente',
      });

      const pedidoSalvo = await novoPedido.save();

      return this.buscarPorId(pedidoSalvo.id);
    } catch (erro) {
      await this.devolverEstoque(itensPedido);
      throw erro;
    }
  }

  async atualizar(
    id: string,
    dados: AtualizarPedidoDto,
  ): Promise<any> {
    const pedido = await this.pedidoModel.findById(id).exec();

    if (!pedido) {
      throw new NotFoundException('Pedido não encontrado.');
    }

    if (pedido.status === 'cancelado' && dados.status !== 'cancelado') {
      throw new BadRequestException(
        'Não é possível alterar um pedido cancelado.',
      );
    }

    if (dados.status === 'cancelado' && pedido.status !== 'cancelado') {
      await this.devolverEstoque(pedido.itens);
    }

    await this.pedidoModel.findByIdAndUpdate(
      id,
      dados,
      { new: true, runValidators: true },
    ).exec();

    return this.buscarPorId(id);
  }

  async excluir(id: string): Promise<PedidoDocument> {
    const pedido = await this.pedidoModel.findById(id).exec();

    if (!pedido) {
      throw new NotFoundException('Pedido não encontrado.');
    }

    if (pedido.status !== 'cancelado') {
      await this.devolverEstoque(pedido.itens);
    }

    await this.pedidoModel.findByIdAndDelete(id).exec();

    return pedido;
  }
}
