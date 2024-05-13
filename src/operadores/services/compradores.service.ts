import { Injectable, NotFoundException } from '@nestjs/common';
import { Comprador } from '../entities/comprador.entity';

@Injectable()
export class CompradoresService {
  private idCont = 1;
  private compradores: Comprador[] = [
    {
      id: 1,
      nombre: 'Juan',
      apellido: 'Perez',
      telefono: 1123456789,
    },
  ];

  findAll() {
    return this.compradores;
  }

  findOne(id: number) {
    const comprador = this.compradores.find((item) => item.id === id);
    if (!comprador) {
      throw new NotFoundException(`El comprador con id: #${id} no existe`);
    }
    return comprador;
  }
}
