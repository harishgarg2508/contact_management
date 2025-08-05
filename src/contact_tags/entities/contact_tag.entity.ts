import { Contact } from "src/contacts/entities/contact.entity";
import { Tag } from "src/tags/entities/tag.entity";
import {  CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";

@Unique(['tag', 'contact'])
@Entity()
export class ContactTag {
    @PrimaryGeneratedColumn()
    id: number


    @ManyToOne(() => Tag, tag => tag.contact_tags)
    tag: Tag

    @ManyToOne(()=>Contact, contact => contact.contact_tags)
    contact: Contact
  

    @CreateDateColumn()
    created_at: Date
}
