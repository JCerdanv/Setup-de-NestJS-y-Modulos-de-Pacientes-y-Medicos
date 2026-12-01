// src/pacientes/dto/create-paciente.dto.ts

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreatePacienteDto {
  @ApiProperty({ example: 'Carlos', description: 'Nombre del paciente' })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  nombre: string;

  @ApiProperty({ example: 'Quispe', description: 'Apellido del paciente' })
  @IsString()
  @IsNotEmpty({ message: 'El apellido es obligatorio' })
  apellido: string;

  @ApiProperty({ example: '72345678', description: 'Documento Nacional de Identidad (DNI)' })
  @IsString()
  @IsNotEmpty({ message: 'El DNI es obligatorio' })
  dni: string;

  @ApiProperty({ example: '912345678', description: 'Número de teléfono o celular' })
  @IsString()
  @IsNotEmpty({ message: 'El teléfono es obligatorio' })
  phone_number: string;

  @ApiProperty({ example: 'carlos.quispe@correo.pe', description: 'Correo electrónico del paciente' })
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  @IsNotEmpty({ message: 'El correo es obligatorio' })
  ecorreo: string;

  @ApiProperty({ example: '1990-05-15T00:00:00.000Z', description: 'Fecha de nacimiento (ISO 8601)' })
  @IsDateString({}, { message: 'La fecha de nacimiento debe ser válida' })
  @IsNotEmpty({ message: 'La fecha de nacimiento es obligatoria' })
  fechaNacimiento: string;

  @ApiPropertyOptional({ example: 'Alergia a la penicilina', description: 'Observaciones médicas opcionales' })
  @IsString()
  @IsOptional()
  comentario?: string;
}
