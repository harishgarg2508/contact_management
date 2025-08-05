import { ContactTag } from "src/contact_tags/entities/contact_tag.entity";
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Contact {

  @PrimaryGeneratedColumn()
  id: number

  @Column()
  name: string

  @Column({unique: true})
  phone: string

  @OneToMany(()=>ContactTag, contactTag => contactTag.contact)
  contact_tags: ContactTag[]

  @CreateDateColumn()
  created_at: Date
}
