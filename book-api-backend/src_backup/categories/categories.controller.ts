
import { Controller, Get, Query, Param } from '@nestjs/common';
import { categories, getCategoryBySlug } from '../data/mockdata';

@Controller('categories')
export class CategoriesController {
  @Get()
  find(@Query('navigationId') navigationId: string) {
    return navigationId ? categories.filter(c => c.navigationId === navigationId) : categories;
  }

  @Get('slug/:slug')
  findBySlug(@Param('slug') slug: string) {
    return getCategoryBySlug(slug);
  }
}
