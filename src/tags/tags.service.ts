import { Injectable } from '@nestjs/common';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';
import { TagsRepository } from 'src/repository/tags.repository';
import { In } from 'typeorm';

@Injectable()
export class TagsService {
  constructor(private readonly tagsRepository: TagsRepository) { }
  async createTag(createTagDto: CreateTagDto) {
    return this.tagsRepository.createTag(createTagDto);
  }


  async upsertTags(tagNames: string[]) {


    const tagsToInsert = tagNames?.map((name) => ({ name }));

    const tags = await this.tagsRepository.upsert(tagsToInsert, ['name']);

    return tags?.raw ?? [];

    // const existingTags = await this.tagsRepository.find({ where: { name: In(tagNames) } });
    // console.log(existingTags)
    // const newTags = tagNames.filter(tag => !existingTags.find(existingTag => existingTag.name === tag));
    // console.log(newTags)
    // const newTagsToCreate = newTags.map(name => this.tagsRepository.create({ name }));
    // const newTagsCreated = await this.tagsRepository.save(newTagsToCreate);

    // return [...existingTags, ...newTagsCreated];


  }


  findAll() {
    return `This action returns all tags`;
  }

  findOne(id: number) {
    return `This action returns a #${id} tag`;
  }

  update(id: number, updateTagDto: UpdateTagDto) {
    return `This action updates a #${id} tag`;
  }

  remove(id: number) {
    return `This action removes a #${id} tag`;
  }
}
