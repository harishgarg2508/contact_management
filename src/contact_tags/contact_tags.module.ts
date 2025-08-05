import { Module } from '@nestjs/common';
import { ContactTagsService } from './contact_tags.service';
import { ContactTagsController } from './contact_tags.controller';
import { ContactTagsRepository } from 'src/repository/contact_tags.repository';
import { TagsRepository } from 'src/repository/tags.repository';
import { TagsModule } from 'src/tags/tags.module';

@Module({
  imports: [TagsModule],
  controllers: [ContactTagsController],
  providers: [ContactTagsService,ContactTagsRepository,TagsRepository],
})
export class ContactTagsModule {}
