// src/medicos/dto/update-medico.dto.ts

import { PartialType } from '@nestjs/swagger';
import { CreateMedicoDto } from './create-medico.dto';

export class UpdateMedicoDto extends PartialType(CreateMedicoDto) {}
