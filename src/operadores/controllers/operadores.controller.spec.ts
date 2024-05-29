import { Test, TestingModule } from '@nestjs/testing';
import { OpertorsController } from './operadores.controller';

describe('OperatorsController', () => {
  let controller: OpertorsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OpertorsController],
    }).compile();

    controller = module.get<OpertorsController>(OpertorsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
