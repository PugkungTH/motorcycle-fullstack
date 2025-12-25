// motorcycles.controller.ts
import { Controller, Get, Param, Query } from '@nestjs/common';
import { MotorcyclesService } from './motorcycles.service';

@Controller('motorcycles')
export class MotorcyclesController {
  constructor(private readonly service: MotorcyclesService) {}

  @Get()
  findAll(@Query() query: any) {
    return this.service.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }
}
