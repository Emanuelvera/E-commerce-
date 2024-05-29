import { Injectable, NotFoundException } from '@nestjs/common';
import { Category } from '../entities/categoria.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCategoryDTO, UpdateCategoryDTO } from '../dtos/categorias.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category) private categoryRepo: Repository<Category>,
  ) {}

  findAll() {
    return this.categoryRepo.find();
  }

  findOne(nombre: string) {
    const category = this.categoryRepo.findOne({ nombre });
    if (!category) {
      throw new NotFoundException(`La categoria con id: #${nombre} no existe`);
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
    const category = await this.categoryRepo.findOne({ id });
    this.categoryRepo.merge(category, changes);
    return this.categoryRepo.save(category);

    /*await this.productRepo.save(newProduct);
    return 'Usuario modificado exitosamente';*/
  }

  remove(id: number) {
    return this.categoryRepo.delete(id);
  }
}
