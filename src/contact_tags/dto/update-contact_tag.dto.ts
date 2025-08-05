import { PartialType } from '@nestjs/mapped-types';
import { CreateContactTagDto } from './create-contact_tag.dto';

export class UpdateContactTagDto extends PartialType(CreateContactTagDto) {}
