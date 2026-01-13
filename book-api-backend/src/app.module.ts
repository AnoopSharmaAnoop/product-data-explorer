import { Module } from '@nestjs/common';
import { ProductsController } from './products/products.controller';
import { CategoriesController } from './categories/categories.controller';
import { NavigationsController } from './navigations/navigations.controller';

@Module({
  controllers: [
    ProductsController,
    CategoriesController,
    NavigationsController,
  ],
})
export class AppModule {}
