import { Injectable } from '@nestjs/common';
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
}
