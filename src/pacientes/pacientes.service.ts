// src/pacientes/pacientes.service.ts

// Un paciente pertenece a un médico si tiene al menos una cita con él 
// (citas: { some: { doctorId: user.doctorId } }):

import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePacienteDto } from './dto/create-paciente.dto';
import { UpdatePacienteDto } from './dto/update-paciente.dto';

@Injectable()
export class PacientesService {
  constructor(private readonly prisma: PrismaService) {}

 findAll(user?: any) {
  if (user?.role === 'MEDICO') {
    return this.prisma.paciente.findMany({
      where: {
        citas: { some: { doctorId: user.doctorId } },
      },
    });
  }
  return this.prisma.paciente.findMany();
  }

 async findOne(id: number, user?: any) {
  if (user?.role === 'MEDICO') {
    return this.prisma.paciente.findFirst({
      where: {
        id,
        citas: { some: { doctorId: user.doctorId } },
      },
    });
  }
  return this.prisma.paciente.findUnique({ where: { id } });
 }

  create(data: CreatePacienteDto) {
    if (new Date(data.fechaNacimiento) > new Date()) {
      throw new BadRequestException(
        'La fecha de nacimiento no puede ser futura',
      );
    }

    return this.prisma.paciente.create({
      data: {
        ...data,
        fechaNacimiento: new Date(data.fechaNacimiento),
      },
    });
  }

  async update(id: number, data: UpdatePacienteDto, user?: any) {
    if (user?.role === 'MEDICO') {
       const esSuPaciente = await this.findOne(id, user);
       if (!esSuPaciente) {
          throw new ForbiddenException('No tienes permiso para modificar este paciente');
       }
    } 
    if (data.fechaNacimiento && new Date(data.fechaNacimiento) > new Date()) {
      throw new BadRequestException(
        'La fecha de nacimiento no puede ser futura',
      );
    }

    return this.prisma.paciente.update({
      where: { id },
      data: {
        ...data,
        ...(data.fechaNacimiento && {
          fechaNacimiento: new Date(data.fechaNacimiento),
        }),
      },
    });
  }

  remove(id: number) {
    return this.prisma.paciente.delete({
      where: { id },
    });
  }
}
