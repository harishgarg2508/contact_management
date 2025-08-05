
import { Injectable } from '@nestjs/common';
import { CreateContactTagDto } from 'src/contact_tags/dto/create-contact_tag.dto';
import { ContactTag } from 'src/contact_tags/entities/contact_tag.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class ContactTagsRepository extends Repository<ContactTag> {
  constructor(private readonly dataSource: DataSource) {
    super(ContactTag, dataSource.createEntityManager());

  }
  async createContactTag(createContactTagDto: CreateContactTagDto) {
    const contactTag = this.create({
     
    });
    await this.save(contactTag);
    return contactTag;
  }
}