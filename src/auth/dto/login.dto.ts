// src/auth/dto/login.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'recepcion@clinica.pe', description: 'Correo electrónico registrado' })
  @IsEmail()
  @IsNotEmpty()
  ecorreo: string;

  @ApiProperty({ example: 'ingresos', description: 'Contraseña del usuario' })
  @IsString()
  @IsNotEmpty()
  password: string;
}
