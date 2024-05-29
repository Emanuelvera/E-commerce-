import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDTO, UpdateProductDTO } from '../dtos/productos.dto';
import { Product } from '../entities/producto.entity';
import { ManufacturersService } from './fabricantes.service';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private productRepo: Repository<Product>,
    private manufacturersService: ManufacturersService,
  ) {}

  findAll() {
    return this.productRepo.find({
      relations: ['manufacturer'],
    });
  }

  async findOne(id: number) {
    const product = this.productRepo.findOne(id, {
      relations: ['manufacturer'],
    });
    if (!product) {
      throw new NotFoundException(`El producto con id: #${id} no existe`);
    }
    return product;
  }

  async create(data: CreateProductDTO) {
    const newProduct = this.productRepo.create(data);
    if (data.manufacturerId) {
      const manufacturer = await this.manufacturersService.findOne(
        data.manufacturerId,
      );
      newProduct.manufacturer = manufacturer;
    }
    return this.productRepo.save(newProduct);

    /*await this.productRepo.save(newProduct);
    return 'Usuario creado exitosamente';*/
  }

  async update(id: number, changes: UpdateProductDTO) {
    const product = await this.productRepo.findOne({ id });
    if (changes.manufacturerId) {
      const manufacturer = await this.manufacturersService.findOne(
        changes.manufacturerId,
      );
      product.manufacturer = manufacturer;
    }
    this.productRepo.merge(product, changes);
    return this.productRepo.save(product);

    /*await this.productRepo.save(newProduct);
    return 'Usuario modificado exitosamente';*/
  }

  remove(id: number) {
    return this.productRepo.delete(id);
  }
}
