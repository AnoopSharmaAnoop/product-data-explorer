
import { Controller, Get, Param, Query } from '@nestjs/common';
import { products, getProductById, getProductDetail, getReviewsByProduct, getRelatedProducts } from '../data/mockdata';

@Controller('products')
export class ProductsController {
  @Get()
  findAll(@Query('categoryId') categoryId: string) {
    return categoryId ? products.filter(p => p.categoryId === categoryId) : products;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return getProductById(id);
  }

  @Get(':id/detail')
  detail(@Param('id') id: string) {
    return getProductDetail(id);
  }

  @Get(':id/reviews')
  reviews(@Param('id') id: string) {
    return getReviewsByProduct(id);
  }

  @Get(':id/related')
  related(@Param('id') id: string, @Query('limit') limit = 4) {
    return getRelatedProducts(id, Number(limit));
  }
}
