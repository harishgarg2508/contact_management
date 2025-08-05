import { Injectable } from '@nestjs/common';
import { CreateContactDto } from 'src/contacts/dto/create-contact.dto';
import { Contact } from 'src/contacts/entities/contact.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class ContactsRepository extends Repository<Contact> {
  constructor(private readonly dataSource: DataSource) {
    super(Contact, dataSource.createEntityManager());
  }

  async createContact(createContactDto: CreateContactDto) {
    const contact = this.create(createContactDto);
    await this.save(contact);
    return contact;
  }

  async getContacts(tagIds?: string) {
   const qb = this.createQueryBuilder('contact');
  

   if(tagIds){
    qb.leftJoinAndSelect('contact.contact_tags', 'contact_tag')
    .leftJoinAndSelect('contact_tag.tag', 'tag')
    .where('tag.name IN (:...tagNames)', { tagNames: tagIds.split(',') });
   }


   const contacts = await qb.getMany();
   return contacts;
  }

}

