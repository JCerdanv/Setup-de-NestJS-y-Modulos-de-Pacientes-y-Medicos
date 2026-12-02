// src/pacientes/pacientes.controller.ts

import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  Req,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreatePacienteDto } from './dto/create-paciente.dto';
import { UpdatePacienteDto } from './dto/update-paciente.dto';
import { PacientesService } from './pacientes.service';

@ApiTags('Pacientes')
@ApiBearerAuth()
@Roles('RECEPCIONISTA', 'MEDICO') // A nivel de clase 
@Controller('pacientes')
export class PacientesController {
  constructor(private readonly pacientesService: PacientesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los pacientes' })
  @ApiResponse({ status: 200, description: 'Lista de pacientes obtenida' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Sin permisos de RECEPCIONISTA' })
  findAll(@Req() req: any) {
    return this.pacientesService.findAll(req.user);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un paciente por su ID' })
  @ApiResponse({ status: 200, description: 'Paciente encontrado' })
  @ApiResponse({ status: 404, description: 'Paciente no encontrado' })
  async findOne(@Param('id') id: string, @Req() req: any) {
    const paciente = await this.pacientesService.findOne(+id, req.user);
    if (!paciente) {
      throw new NotFoundException(`Paciente con ID ${id} no encontrado`);
    }
    return paciente;
  }

  @Post()
  @Roles('RECEPCIONISTA')
  @ApiOperation({ summary: 'Registrar un nuevo paciente' })
  @ApiResponse({ status: 201, description: 'Paciente creado exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  create(@Body() body: CreatePacienteDto) {
    return this.pacientesService.create(body);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar datos de un paciente' })
  @ApiResponse({ status: 200, description: 'Paciente actualizado' })
  @ApiResponse({ status: 404, description: 'Paciente no encontrado' })
    update(@Param('id') id: string, @Body() body: UpdatePacienteDto, @Req() req: any) {
    return this.pacientesService.update(+id, body, req.user);
  }

  @Delete(':id')
  @Roles('RECEPCIONISTA')
  @ApiOperation({ summary: 'Eliminar un paciente por ID' })
  @ApiResponse({ status: 200, description: 'Paciente eliminado' })
  @ApiResponse({ status: 404, description: 'Paciente no encontrado' })
  remove(@Param('id') id: string) {
    return this.pacientesService.remove(+id);
  }
}
