import { Controller, Get, Query, Param } from '@nestjs/common';
import { categories, getCategoryBySlug } from '../data/mockdata';

@Controller('categories')
export class CategoriesController {

  @Get()
  find(@Query('navigationId') navigationId?: string) {
    if (navigationId) {
      return categories.filter(
        c => c.navigationId === navigationId && c.parentId === null
      );
    }

    // default: only top-level categories
    return categories.filter(c => c.parentId === null);
  }

  @Get('slug/:slug')
  findBySlug(@Param('slug') slug: string) {
    return getCategoryBySlug(slug);
  }
}
