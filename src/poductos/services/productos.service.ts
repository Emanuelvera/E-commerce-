import { Injectable, NotFoundException } from '@nestjs/common';
import { Producto } from 'src/poductos/entities/producto.entity';

@Injectable()
export class ProductosService {
  private idCont = 1;
  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Prod A',
      descripcion: 'Descripcion producto A',
      precio: 6500,
      stock: 1,
      origen: 'China',
      imagen: '',
    },
  ];

  findAll() {
    return this.productos;
  }

  findOne(id: number) {
    const product = this.productos.find((item) => item.id === id);
    if (!product) {
      throw new NotFoundException(`El producto con id: #${id} no existe`);
    }
    return product;
  }

  create(payload: any) {
    this.idCont = this.idCont + 1;
    const newProduct = {
      id: this.idCont,
      ...payload,
    };
    this.productos.push(newProduct);
    return newProduct;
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
    const index = this.productos.findIndex((item) => item.id === id);
    if (index === -1) {
      4;
      throw new NotFoundException(`El producto #${id} no se encuentra`);
    }
    this.productos.splice(index, 1);
    return true;
  }
}
