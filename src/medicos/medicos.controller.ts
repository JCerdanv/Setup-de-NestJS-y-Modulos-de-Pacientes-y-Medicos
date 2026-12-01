// src/medicos/medicos.controller.ts

import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreateMedicoDto } from './dto/create-medico.dto';
import { UpdateMedicoDto } from './dto/update-medico.dto';
import { MedicosService } from './medicos.service';

@ApiTags('Médicos')
@ApiBearerAuth()
@Controller('medicos')
@Roles('RECEPCIONISTA')
export class MedicosController {
  constructor(private readonly medicosService: MedicosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los médicos' })
  @ApiResponse({ status: 200, description: 'Lista de médicos obtenida' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Sin permisos de RECEPCIONISTA' })
  findAll() {
    return this.medicosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un médico por su ID' })
  @ApiResponse({ status: 200, description: 'Médico encontrado' })
  @ApiResponse({ status: 404, description: 'Médico no encontrado' })
  async findOne(@Param('id') id: string) {
    const medico = await this.medicosService.findOne(+id);
    if (!medico) {
      throw new NotFoundException(`Medico con ID ${id} no encontrado`);
    }
    return medico;
  }

  @Post()
  @ApiOperation({ summary: 'Registrar un nuevo médico' })
  @ApiResponse({ status: 201, description: 'Médico creado exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  create(@Body() body: CreateMedicoDto) {
    return this.medicosService.create(body);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar datos de un médico' })
  @ApiResponse({ status: 200, description: 'Médico actualizado' })
  @ApiResponse({ status: 404, description: 'Médico no encontrado' })
  update(@Param('id') id: string, @Body() body: UpdateMedicoDto) {
    return this.medicosService.update(+id, body);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un médico por ID' })
  @ApiResponse({ status: 200, description: 'Médico eliminado' })
  @ApiResponse({ status: 404, description: 'Médico no encontrado' })
  remove(@Param('id') id: string) {
    return this.medicosService.remove(+id);
  }
}
