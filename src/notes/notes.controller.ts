import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { NotesService } from './notes.service';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('notes')
export class NotesController {
  constructor(private notesService: NotesService) {}

  @Post()
  create(@Body() body: { title: string; content: string; tags?: string[] }, @Request() req) {
    return this.notesService.create(body, req.user);
  }

  @Get()
  findAll(@Request() req) {
    return this.notesService.findAll(req.user);
  }

  @Get(':id')
  findOne(@Param('id') id: number, @Request() req) {
    return this.notesService.findOne(id, req.user);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() body: Partial<{ title: string; content: string; tags: string[] }>, @Request() req) {
    return this.notesService.update(id, body, req.user);
  }

  @Delete(':id')
  delete(@Param('id') id: number, @Request() req) {
    return this.notesService.delete(id, req.user);
  }
}