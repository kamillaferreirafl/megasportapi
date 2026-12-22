import {
  IsString,
  IsNotEmpty,
  IsEmail,
  MinLength,
  IsOptional,
} from 'class-validator';

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CriarUsuarioDto {
  @ApiProperty({ example: 'Maria Silva', description: 'Nome do usuário' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'maria@email.com', description: 'E-mail do usuário' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'senha123', description: 'Senha com no mínimo 6 caracteres' })
  @IsString()
  @MinLength(6)
  senha: string;

  @ApiPropertyOptional({ example: '21999999999', description: 'Telefone do usuário' })
  @IsOptional()
  @IsString()
  telefone?: string;
}
