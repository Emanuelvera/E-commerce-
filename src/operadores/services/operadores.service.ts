import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductsService } from 'src/poductos/services/productos.service';
import { Operator } from '../entities/operador.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateOperatorDTO, UpdateOperatorDTO } from '../dtos/operadores.dto';
import { BuyersService } from './compradores.service';
/*import { Order } from '../entities/pedido.entity';
import { any, number } from 'joi';*/

@Injectable()
export class OperatorsService {
  constructor(
    private productsService: ProductsService,
    @InjectRepository(Operator) private operatorRepo: Repository<Operator>,
    private buyerService: BuyersService,
    /*    @InjectRepository(Product) private productsRepo: Repository<Product>,
     */
  ) {}

  findAll() {
    return this.operatorRepo.find({
      relations: ['buyer'],
    });
  }

  async findOne(id: number) {
    const operator = await this.operatorRepo.findOne(id, {
      relations: ['buyer'],
    });
    if (!operator) {
      throw new NotFoundException(`El operador con id: #${id} no existe`);
    }
    return operator;
  }

  async create(data: CreateOperatorDTO) {
    const newOperator = this.operatorRepo.create(data);
    if (data.buyerId) {
      const buyer = await this.buyerService.findOne(data.buyerId);
      newOperator.buyer = buyer;
    }
    return this.operatorRepo.save(newOperator);
  }

  async update(id: number, changes: UpdateOperatorDTO) {
    const operator = await this.findOne(id);
    const updOperator = this.operatorRepo.merge(operator, changes);
    return this.operatorRepo.save(updOperator);
  }

  /*  async getOrderByUser(id: number): Promise<Order> {
    const operator = await this.operatorRepo.findOne(id);
    return {
      id: number,
      createAt: new Date(),
      updateAt: new Date(),
      operator,
      products: await this.productsService.findAll(), // Usa ProductsService en lugar de productsService
    };
  }*/

  remove(id: number) {
    return this.operatorRepo.delete(id);
  }
}

