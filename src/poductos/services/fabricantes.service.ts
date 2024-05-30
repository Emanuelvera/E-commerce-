import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  CreateManufacturerDTO,
  UpdateManufacturerDTO,
} from '../dtos/fabricantes.dto';
import { Manufacturer } from '../entities/fabricante.entity';

@Injectable()
export class ManufacturersService {
  constructor(
    @InjectRepository(Manufacturer)
    private manufacturerRepo: Repository<Manufacturer>,
  ) {}

  findAll() {
    return this.manufacturerRepo.find({
      relations: ['products'],
    });
  }

  async findOne(id: number) {
    const manufacturer = await this.manufacturerRepo.findOne(id);
    if (!Manufacturer) {
      throw new NotFoundException(`El Manufacturer con id: #${id} no existe`);
    }
    return manufacturer;
  }

  create(data: CreateManufacturerDTO) {
    const newManufacturer = this.manufacturerRepo.create(data);
    return this.manufacturerRepo.save(newManufacturer);

    /*await this.productRepo.save(newProduct);
    return 'Usuario creado exitosamente';*/
  }

  async update(id: number, changes: UpdateManufacturerDTO) {
    const manufacturer = await this.manufacturerRepo.findOne({ id });
    this.manufacturerRepo.merge(manufacturer, changes);
    return this.manufacturerRepo.save(manufacturer);

    /*await this.productRepo.save(newProduct);
    return 'Usuario modificado exitosamente';*/
  }

  remove(id: number) {
    return this.manufacturerRepo.delete(id);
  }
}
