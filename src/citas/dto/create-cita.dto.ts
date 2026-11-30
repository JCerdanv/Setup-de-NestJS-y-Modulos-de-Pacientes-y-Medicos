// src/citas/dto/create-cita.dto.ts

import { IsDateString, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateCitaDto {
  @IsInt()
  patientId: number;

  @IsInt()
  doctorId: number;

  @IsDateString()
  dateTime: string;

  @IsOptional()
  @IsString()
  diagnosis?: string;
}
