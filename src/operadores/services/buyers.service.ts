import { Injectable, NotFoundException } from '@nestjs/common';
import { Buyer } from '../entities/buyer.entity';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateBuyersDTO, UpdateBuyersDTO } from '../dtos/buyers.dto';

@Injectable()
export class BuyersService {
  constructor(@InjectModel(Buyer.name) private buyerModel: Model<Buyer>) {}

  findAll() {
    return this.buyerModel.find().exec();
  }

  async findOne(id: string) {
    const buyer = await this.buyerModel.findById(id).exec();
    if (!buyer) {
      throw new NotFoundException(`El producto con id: #${id} no existe`);
    }
    return buyer;
  }

  create(data: CreateBuyersDTO) {
    const newBuyer = new this.buyerModel(data);
    return newBuyer.save();
  }

  update(id: string, changes: UpdateBuyersDTO) {
    const buyer = this.buyerModel
      .findByIdAndUpdate(id, { $set: changes }, { new: true })
      .exec();
    if (!buyer) {
      throw new NotFoundException(`Buyer #${id} not found`);
    }
    return buyer;
  }

  remove(id: string) {
    return this.buyerModel.findByIdAndDelete(id);
  }
}
