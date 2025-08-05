
import { ContactTag } from "src/contact_tags/entities/contact_tag.entity";
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()

export class Tag {

    @PrimaryGeneratedColumn()
    id: number

    @Column({unique: true})
    name: string

    @OneToMany(() => ContactTag, contactTag => contactTag.tag)
    contact_tags: ContactTag[]

    @CreateDateColumn()
    created_at: Date
}
