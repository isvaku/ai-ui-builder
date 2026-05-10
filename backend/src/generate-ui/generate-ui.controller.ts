import { Body, Controller, Get, MessageEvent, Param, Post, Sse } from '@nestjs/common';
import { Observable } from 'rxjs';
import { GenerateUiDto, IterateDto } from './dto/generate-ui.dto';
import { GenerateUiService } from './generate-ui.service';

@Controller('generate-ui')
export class GenerateUiController {
  constructor(private readonly generateUiService: GenerateUiService) {}

  @Post()
  create(@Body() dto: GenerateUiDto) {
    return this.generateUiService.create(dto);
  }

  @Sse(':id/stream')
  stream(@Param('id') id: string): Observable<MessageEvent> {
    return this.generateUiService.getStream(id);
  }

  @Post(':id/iterate')
  iterate(@Param('id') id: string, @Body() dto: IterateDto) {
    return this.generateUiService.iterate(id, dto);
  }

  @Get()
  listConversations() {
    return this.generateUiService.listConversations();
  }

  @Get('showcase')
  getShowcase() {
    return this.generateUiService.getShowcase();
  }

  @Get('models')
  getModels() {
    return this.generateUiService.getModels();
  }

  @Get(':id')
  getConversation(@Param('id') id: string) {
    return this.generateUiService.getConversation(id);
  }
}
