import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Produto, ProdutoDocument } from './schemas/produto.schema';
import { CriarProdutoDto } from './dto/criar-produto.dto';
import { AtualizarProdutoDto } from './dto/atualizar-produto.dto';
import { FiltrosProdutoDto } from './dto/filtros-produto.dto';

@Injectable()
export class ProdutosService {
  constructor(
    @InjectModel(Produto.name)
    private readonly produtoModel: Model<ProdutoDocument>,
  ) {}

  // Listar todos os produtos
  async listarTodos(): Promise<Produto[]> {
    return this.produtoModel.find().exec();
  }

  // Filtrar produtos
  async filtrar(filtros: FiltrosProdutoDto): Promise<Produto[]> {
    const consulta: Record<string, any> = {};

    if (filtros.nome) {
      consulta.nome = { $regex: filtros.nome, $options: 'i' };
    }

    if (filtros.categoria) {
      consulta.categoria = filtros.categoria;
    }

    if (filtros.marca) {
      consulta.marca = { $regex: filtros.marca, $options: 'i' };
    }

    return this.produtoModel.find(consulta).exec();
  }

  // Cadastrar um produto
  async criar(dados: CriarProdutoDto): Promise<Produto> {
    const novoProduto = new this.produtoModel(dados);
    return novoProduto.save();
  }

  // Atualizar um produto
  async atualizar(
    id: string,
    dados: AtualizarProdutoDto,
  ): Promise<Produto> {
    const produto = await this.produtoModel
      .findByIdAndUpdate(id, dados, {
        new: true,
        runValidators: true,
      })
      .exec();

    if (!produto) {
      throw new NotFoundException('Produto não encontrado.');
    }

    return produto;
  }

  // Excluir um produto
  async excluir(id: string): Promise<Produto> {
    const produto = await this.produtoModel
      .findByIdAndDelete(id)
      .exec();

    if (!produto) {
      throw new NotFoundException('Produto não encontrado.');
    }

    return produto;
  }
}
