// src/citas/dto/create-cita.dto.ts

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateCitaDto {
  @ApiProperty({ example: 1, description: 'ID del paciente registrado' })
  @IsInt()
  patientId: number;

  @ApiProperty({ example: 4, description: 'ID del médico asignado' })
  @IsInt()
  doctorId: number;

  @ApiProperty({
    example: '2026-12-05T10:00:00.000Z',
    description: 'Fecha y hora de la cita en formato ISO 8601',
  })
  @IsDateString()
  dateTime: string;

  @ApiPropertyOptional({
    example: 'Control general',
    description: 'Diagnóstico o motivo inicial de la consulta',
  })
  @IsOptional()
  @IsString()
  diagnosis?: string;
}
