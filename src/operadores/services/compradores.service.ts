import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Buyer } from '../entities/comprador.entity';
import { CreateBuyerDTO, UpdateBuyerDTO } from '../dtos/compradores.dto';

@Injectable()
export class BuyersService {
  constructor(@InjectRepository(Buyer) private buyerRepo: Repository<Buyer>) {}

  findAll() {
    return this.buyerRepo.find();
  }

  findOne(id: number) {
    const buyer = this.buyerRepo.findOne({ id });
    if (!buyer) {
      throw new NotFoundException(`El Comprador con id: #${id} no existe`);
    }
    return buyer;
  }

  create(data: CreateBuyerDTO) {
    const newBuyer = this.buyerRepo.create(data);
    return this.buyerRepo.save(newBuyer);

    /*await this.productRepo.save(newProduct);
    return 'Usuario creado exitosamente';*/
  }

  async update(id: number, changes: UpdateBuyerDTO) {
    const product = await this.buyerRepo.findOne({ id });
    this.buyerRepo.merge(product, changes);
    return this.buyerRepo.save(product);
  }

  remove(id: number) {
    return this.buyerRepo.delete(id);
  }
}

