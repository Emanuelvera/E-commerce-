import { Injectable, NotFoundException } from '@nestjs/common';
import { Operator } from '../entities/operator.entity';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateOperatorsDTO, UpdateOperatorsDTO } from '../dtos/operators.dto';

@Injectable()
export class OperatorsService {
  constructor(
    @InjectModel(Operator.name) private operatorModel: Model<Operator>,
  ) {}

  findAll() {
    return this.operatorModel.find().exec();
  }

  async findOne(id: string) {
    const operator = await this.operatorModel.findById(id).exec();
    if (!operator) {
      throw new NotFoundException(`El operador con id: #${id} no existe`);
    }
    return operator;
  }

  create(data: CreateOperatorsDTO) {
    const newOperator = new this.operatorModel(data);
    return newOperator.save();
  }

  update(id: string, changes: UpdateOperatorsDTO) {
    const operator = this.operatorModel
      .findByIdAndUpdate(id, { $set: changes }, { new: true })
      .exec();
    if (!operator) {
      throw new NotFoundException(`Operador #${id} no encontrado`);
    }
    return operator;
  }

  remove(id: string) {
    return this.operatorModel.findByIdAndDelete(id);
  }
}
