import { Injectable } from '@nestjs/common';
import { CreateContactTagDto } from './dto/create-contact_tag.dto';
import { UpdateContactTagDto } from './dto/update-contact_tag.dto';
import { ContactTagsRepository } from 'src/repository/contact_tags.repository';
import { TagsRepository } from 'src/repository/tags.repository';
import { TagsService } from 'src/tags/tags.service';
import { In } from 'typeorm';

@Injectable()
export class ContactTagsService {
  constructor(private readonly contactTagsRepository: ContactTagsRepository,
    private readonly tagsService: TagsService,
    private readonly tagsRepository: TagsRepository
  ) {}


  async create(createContactTagDto: CreateContactTagDto) {
  const { contactIds, tagNames } = createContactTagDto;
  await this.tagsService.upsertTags(tagNames);

  const tags = await this.tagsRepository.find({ where: { name: In(tagNames) } });

  const contactTags = contactIds.flatMap((contactId) =>
    tags.map((tag) => ({
      contact: { id: contactId },
      tag: { id: tag.id },
    }))
  );

  const existingContactTags = await this.contactTagsRepository.find({
    where: { contact: { id: In(contactIds) }, tag: { name: In(tagNames) } },
  });
  console.log(contactTags)

  if(existingContactTags.length > 0) {
    return `existingContactTags ${existingContactTags.length} already exist`;
  }
  
  
  await this.contactTagsRepository.save(contactTags);

  return contactTags;
}

  findAll() {
    return `This action returns all contactTags`;
  }

  findOne(id: number) {
    return `This action returns a #${id} contactTag`;
  }

  update(id: number, updateContactTagDto: UpdateContactTagDto) {
    return `This action updates a #${id} contactTag`;
  }

  remove(id: number) {
    return `This action removes a #${id} contactTag`;
  }
}
