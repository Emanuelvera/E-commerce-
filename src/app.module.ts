import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PoductosModule } from './poductos/poductos.module';
import { OperadoresModule } from './operadores/operadores.module';
//import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [PoductosModule, OperadoresModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
