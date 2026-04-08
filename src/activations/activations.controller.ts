import { Controller, Post, Get, Body } from '@nestjs/common';
import { ActivationsService } from './activations.service';
import { ActivateDto } from './dto/activate.dto';

@Controller('activations')
export class ActivationsController {
  constructor(private readonly activationsService: ActivationsService) {}

  @Post()
  activate(@Body() dto: ActivateDto) {
    return this.activationsService.activate(dto);
  }

  @Get()
  findAll() {
    return this.activationsService.findAll();
  }
}
