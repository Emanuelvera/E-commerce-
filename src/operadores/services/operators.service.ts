import { Injectable, NotFoundException } from '@nestjs/common';
import { Operator } from '../entities/operator.entity';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  CreateOperatorsDTO,
  OperatorsResponseDTO,
  UpdateOperatorsDTO,
} from '../dtos/operators.dto';
import * as bcrypt from 'bcrypt';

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

  async findByEmail(email: string): Promise<Operator> {
    const operator = await this.operatorModel.findOne({ email }).exec();
    if (!operator) {
      throw new NotFoundException(`Operador con email: ${email} no encontrado`);
    }
    return operator;
  }

  async create(data: CreateOperatorsDTO): Promise<OperatorsResponseDTO> {
    const newModel = new this.operatorModel(data);
    const hashPassword = await bcrypt.hash(newModel.password, 10);
    newModel.password = hashPassword;
    const model = await newModel.save();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...rta } = model.toJSON();
    return rta as OperatorsResponseDTO;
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
