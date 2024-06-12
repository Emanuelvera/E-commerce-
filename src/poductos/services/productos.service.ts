import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDTO, UpdateProductDTO } from '../dtos/productos.dto';
import { Product } from '../entities/producto.entity';
import { Manufacturer } from '../entities/fabricante.entity';
import { Category } from '../entities/categoria.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(Manufacturer)
    private manufacturerRepo: Repository<Manufacturer>,
    @InjectRepository(Category) private categoryRepo: Repository<Category>,
  ) {}

  findAll() {
    return this.productRepo.find({
      relations: ['manufacturer'],
    });
  }

  async findOne(id: number) {
    const product = await this.productRepo.findOne(id, {
      relations: ['manufacturer', 'categories'],
    });
    if (!product) {
      throw new NotFoundException(`El producto con id: #${id} no existe`);
    }
    return product;
  }

  async create(data: CreateProductDTO) {
    const newProduct = this.productRepo.create(data);
    if (data.manufacturerId) {
      const manufacturer = await this.manufacturerRepo.findOne(
        data.manufacturerId,
      );
      newProduct.manufacturer = manufacturer;
    }

    if (data.categoriesIds) {
      const categories = await this.categoryRepo.findByIds(data.categoriesIds);
      newProduct.categories = categories;
    }
    return this.productRepo.save(newProduct);

    /*await this.productRepo.save(newProduct);
    return 'Usuario creado exitosamente';*/
  }

  async update(id: number, changes: UpdateProductDTO) {
    const product = await this.productRepo.findOne({ id });
    if (changes.manufacturerId) {
      const manufacturer = await this.manufacturerRepo.findOne(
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

