import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';

import { Usuario, UsuarioDocument } from './schemas/usuario.schema';
import { CriarUsuarioDto } from './dto/criar-usuario.dto';
import { AtualizarUsuarioDto } from './dto/atualizar-usuario.dto';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectModel(Usuario.name)
    private readonly usuarioModel: Model<UsuarioDocument>,
  ) {}

  private semSenha(usuario: UsuarioDocument): Omit<Usuario, 'senha'> {
    const { senha, ...dados } = usuario.toObject(); return dados as Omit<Usuario, 'senha'>;
  }

  async listarTodos(): Promise<Omit<Usuario, 'senha'>[]> {
    const usuarios = await this.usuarioModel.find().exec();
    return usuarios.map((usuario) => this.semSenha(usuario));
  }

  async criar(dados: CriarUsuarioDto): Promise<Omit<Usuario, 'senha'>> {
    const email = dados.email.toLowerCase().trim();

    const existente = await this.usuarioModel.findOne({ email }).exec();

    if (existente) {
      throw new ConflictException('Este e-mail já está cadastrado.');
    }

    const senhaCriptografada = await bcrypt.hash(dados.senha, 10);

    const novoUsuario = new this.usuarioModel({
      ...dados,
      email,
      senha: senhaCriptografada,
    });

    const usuarioSalvo = await novoUsuario.save();

    return this.semSenha(usuarioSalvo);
  }

  async atualizar(
    id: string,
    dados: AtualizarUsuarioDto,
  ): Promise<Omit<Usuario, 'senha'>> {
    const usuario = await this.usuarioModel.findById(id).exec();

    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    if (dados.email) {
      const email = dados.email.toLowerCase().trim();

      const existente = await this.usuarioModel
        .findOne({ email, _id: { $ne: id } })
        .exec();

      if (existente) {
        throw new ConflictException('Este e-mail já está cadastrado.');
      }

      dados.email = email;
    }

    if (dados.senha) {
      dados.senha = await bcrypt.hash(dados.senha, 10);
    }

    const usuarioAtualizado = await this.usuarioModel
      .findByIdAndUpdate(id, dados, {
        new: true,
        runValidators: true,
      })
      .exec();

    if (!usuarioAtualizado) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    return this.semSenha(usuarioAtualizado);
  }

  async excluir(id: string): Promise<Omit<Usuario, 'senha'>> {
    const usuario = await this.usuarioModel
      .findByIdAndDelete(id)
      .exec();

    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    return this.semSenha(usuario);
  }
}



