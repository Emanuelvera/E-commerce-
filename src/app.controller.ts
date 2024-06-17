import { Controller, Get, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiKeyGuard } from './auth/guards/api-key.guard';
import { Public } from './auth/decorators/nombre.decorator';

@UseGuards(ApiKeyGuard)
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/tasks/')
  getTasks() {
    return this.appService.getTask();
  }

  @Public()
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  /*  @SetMetadata('isPublic', true)
   */

  @Get('/guards')
  getGuardOn(): string {
    return this.appService.getGuardOn();
  }
  /*
  @Get('usefactory')
  getUseFactory(): string {
    return this.appService.getUseFactory();
  }
  
  @Get('/tareas')
  getTareas() {
    return this.appService.getTareas();
  }*/
}
