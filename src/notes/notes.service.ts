import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Note } from './note.entity';
import { User } from '../users/user.entity';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note)
    private notesRepo: Repository<Note>,
  ) {}

  async create(data: { title: string; content: string; tags?: string[] }, user: User): Promise<Note> {
    const note = this.notesRepo.create({
      title: data.title,
      content: data.content,
      tags: data.tags || [],
      user,
    });
    return this.notesRepo.save(note);
  }

  async findAll(user: User): Promise<Note[]> {
    return this.notesRepo.find({
      where: { user },
      order: { updatedAt: 'DESC' },
    });
  }

  async findOne(id: number, user: User): Promise<Note> {
    const note = await this.notesRepo.findOne({ where: { id, user } });
    if (!note) throw new NotFoundException('Note not found');
    return note;
  }

  async update(id: number, data: Partial<Note>, user: User): Promise<Note> {
    const note = await this.findOne(id, user);
    Object.assign(note, data);
    return this.notesRepo.save(note);
  }

  async delete(id: number, user: User): Promise<void> {
    const note = await this.findOne(id, user);
    await this.notesRepo.remove(note);
  }
}
