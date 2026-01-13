import { Controller, Get, Param } from '@nestjs/common';
import { navigations } from '../data/mockdata';

@Controller('navigations')
export class NavigationsController {

  @Get()
  findAll() {
    return navigations;
  }

  @Get('slug/:slug')
  findBySlug(@Param('slug') slug: string) {
    return navigations.find(n => n.slug === slug);
  }
}
