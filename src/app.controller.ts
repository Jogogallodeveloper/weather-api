import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  healt() {
    return { status: 'ok!' };
  }
}
