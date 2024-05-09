import { Module } from '@nestjs/common';
import { FabricantesController } from './controllers/fabricantes.controller';
import { ProductosController } from './controllers/productos.controller';
import { CategoriasController } from './controllers/categorias.controller';
import { ProductosService } from './services/productos.service';
import { CategoriasService } from './services/categorias.service';

@Module({
  controllers: [
    FabricantesController,
    ProductosController,
    CategoriasController,
  ],
  providers: [ProductosService, CategoriasService, ProductosService],
  exports: [ProductosService],
})
export class PoductosModule {}
