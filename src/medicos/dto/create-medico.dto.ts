// src/medicos/dto/create-medico.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateMedicoDto {
  @ApiProperty({ example: 'Alberto', description: 'Nombre del médico' })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  nombre: string;

  @ApiProperty({ example: 'Mendoza', description: 'Apellido del médico' })
  @IsString()
  @IsNotEmpty({ message: 'El apellido es obligatorio' })
  apellido: string;

  @ApiProperty({ example: 'CMP-54321', description: 'Código de Colegio Médico del Perú' })
  @IsString()
  @IsNotEmpty({ message: 'El CMP es obligatorio' })
  cmp: string;

  @ApiProperty({ example: '987654321', description: 'Teléfono de contacto' })
  @IsString()
  @IsNotEmpty({ message: 'El teléfono es obligatorio' })
  phone_number: string;

  @ApiProperty({ example: 'alberto@salud.pe', description: 'Correo electrónico institucional' })
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  @IsNotEmpty({ message: 'El correo es obligatorio' })
  ecorreo: string;

  @ApiProperty({ example: 1, description: 'ID de la especialidad médica' })
  @IsInt({ message: 'El ID de especialidad debe ser un número entero' })
  @IsNotEmpty({ message: 'La especialidad es obligatoria' })
  specialtyId: number;
}
