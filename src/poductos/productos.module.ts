import { Module } from '@nestjs/common';
import { ManufacturerController } from './controllers/fabricantes.controller';
import { ProductsController } from './controllers/productos.controller';
import { CategoriesController } from './controllers/categorias.controller';
import { ProductsService } from './services/productos.service';
import { CategoriesService } from './services/categorias.service';
import { ManufacturersService } from './services/fabricantes.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/producto.entity';
import { Category } from './entities/categoria.entity';
import { Manufacturer } from './entities/fabricante.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Product, Category, Manufacturer])],
  controllers: [
    ManufacturerController,
    ProductsController,
    CategoriesController,
  ],
  providers: [ProductsService, CategoriesService, ManufacturersService],
  exports: [ProductsService],
})
export class ProductsModule {}
