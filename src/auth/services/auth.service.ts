import { Injectable } from '@nestjs/common';
import { OperatorsService } from 'src/operadores/services/operators.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private operatorsServices: OperatorsService) {}

  async validateUser(email: string, password: string) {
    const operators = await this.operatorsServices.findByEmail(email);
    if (operators) {
      const isMatch = await bcrypt.compare(password, operators.password);
      if (isMatch) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password, ...rta } = operators.toJSON();
        return rta;
      }
    }
    return null;
  }

  /*async validateUser(email: string, password: string) {
    const operator = await this.operatorsServices.findByEmail(email);
    const isMatch = await bcrypt.compare(password, operator.password);
    if (operator && isMatch) {
      return operator;
    }
    return null;
  }*/
}
