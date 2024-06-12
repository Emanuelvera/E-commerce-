import { Module } from '@nestjs/common';
import { CategoriesController } from './controllers/categorias.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Product, ProductSchema } from './entities/product.entity';
import { ProductsController } from './controllers/products.controller';
import { ProductsService } from './services/products.service';
import { CategoriesService } from './services/categories.service';
import { Category, CategorySchema } from './entities/category.entity';
import { Manufacturer } from './entities/manufacturer.entity';
import { ManufacturersController } from './controllers/manufacturers.controller';
import { ManufacturersService } from './services/manufacturers.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Product.name,
        schema: ProductSchema,
      },
      {
        name: Category.name,
        schema: CategorySchema,
      },
      {
        name: Manufacturer.name,
        schema: CategorySchema,
      },
    ]),
  ],
  controllers: [
    ManufacturersController,
    ProductsController,
    CategoriesController,
  ],
  providers: [ProductsService, CategoriesService, ManufacturersService],
  exports: [ProductsService],
})
export class ProductModule {}
