import { Injectable, NotFoundException } from '@nestjs/common';
import { Fabricante } from '../entities/fabricante.entity';

@Injectable()
export class FabricantesService {
  private idCont = 1;
  private fabricantes: Fabricante[] = [
    {
      id: 1,
      nombre: 'Frabicante A',
      direccion: 'Direccion del fabricante A',
      email: 'fabricanteA@fabr.com',
      imagen: 'http://asd.com',
    },
  ];

  findAll() {
    return this.fabricantes;
  }

  findOne(id: number) {
    const Manufacturer = this.fabricantes.find((item) => item.id === id);
    if (!Manufacturer) {
      throw new NotFoundException(`El producto con id: #${id} no existe`);
    }
    return Manufacturer;
  }

  create(payload: any) {
    this.idCont = this.idCont + 1;
    const newManufacturer = {
      id: this.idCont,
      ...payload,
    };
    this.fabricantes.push(newManufacturer);
    return newManufacturer;
  }

  /*update(id: number, payload: UpdateProductDTO) {
    if (product) {
      const index = this.productos.findIndex((item) => item.id === id);
      this.productos[index] = {
        ...product,
        ...payload,
      };
      return this.productos[index];
    }
    return null;
  }*/

  remove(id: number) {
    const index = this.fabricantes.findIndex((item) => item.id === id);
    if (index === -1) {
      4;
      throw new NotFoundException(`El fabricante #${id} no se encuentra`);
    }
    this.fabricantes.splice(index, 1);
    return true;
  }
}
