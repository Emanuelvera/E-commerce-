import { Injectable, NotFoundException } from '@nestjs/common';
import { Categoria } from '../entities/categoria.entity';

@Injectable()
export class CategoriasService {
  private idCont = 1;
  private categorias: Categoria[] = [
    {
      id: 1,
      nombre: 'Terror',
    },
  ];

  findAll() {
    return this.categorias;
  }

  findOne(id: number) {
    const categories = this.categorias.find((item) => item.id === id);
    if (!categories) {
      throw new NotFoundException(`La categoria con id: #${id} no existe`);
    }
    return categories;
  }

  create(payload: any) {
    this.idCont = this.idCont + 1;
    const newCategory = {
      id: this.idCont,
      ...payload,
    };
    this.categorias.push(newCategory);
    return newCategory;
  }

  remove(id: number) {
    const index = this.categorias.findIndex((item) => item.id === id);
    if (index === -1) {
      4;
      throw new NotFoundException(`El producto #${id} no se encuentra`);
    }
    this.categorias.splice(index, 1);
    return true;
  }
}
