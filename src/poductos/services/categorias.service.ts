import { Injectable, NotFoundException } from '@nestjs/common';
import { Category } from '../entities/categoria.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCategoryDTO, UpdateCategoryDTO } from '../dtos/categorias.dto';
import { Product } from '../entities/producto.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category) private categoryRepo: Repository<Category>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
  ) {}

  findAll() {
    return this.categoryRepo.find();
  }

  async findOne(id: number) {
    const category = this.categoryRepo.findOne(id, {
      relations: ['products'],
    });
    if (!category) {
      throw new NotFoundException(`La categoria con id: #${id} no existe`);
    }
    return category;
  }

  create(data: CreateCategoryDTO) {
    const newCategory = this.categoryRepo.create(data);
    return this.categoryRepo.save(newCategory);

    /*await this.productRepo.save(newProduct);
    return 'Usuario creado exitosamente';*/
  }

  async update(id: number, changes: UpdateCategoryDTO) {
    const category = await this.findOne(id);
    this.categoryRepo.merge(category, changes);
    return this.categoryRepo.save(category);

    /*await this.productRepo.save(newProduct);
    return 'Usuario modificado exitosamente';*/
  }

  remove(id: number) {
    return this.categoryRepo.delete(id);
  }
}

