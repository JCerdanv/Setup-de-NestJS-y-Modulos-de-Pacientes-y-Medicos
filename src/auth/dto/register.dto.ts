// (src/auth/dto/register.dto.ts

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { Role } from '@prisma/client';

export class RegisterDto {
  @ApiPropertyOptional({ example: 'Ana Torres', description: 'Nombre completo del usuario' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ example: 'ana.torres@clinica.pe', description: 'Correo electrónico único' })
  @IsEmail()
  @IsNotEmpty()
  ecorreo: string;

  @ApiProperty({ example: 'clave123', minLength: 6, description: 'Contraseña (mínimo 6 caracteres)' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ enum: Role, example: Role.RECEPCIONISTA, description: 'Rol del usuario en el sistema' })
  @IsEnum(Role)
  role: Role;

  @ApiPropertyOptional({ example: 1, description: 'ID de referencia de rol' })
  @IsInt()
  @IsOptional()
  role_id?: number;

  @ApiPropertyOptional({ example: 4, description: 'ID del médico asociado (si aplica)' })
  @IsInt()
  @IsOptional()
  doctorId?: number;
}