import { Module } from '@nestjs/common';
import { TagsService } from './tags.service';
import { TagsController } from './tags.controller';
import { TagsRepository } from 'src/repository/tags.repository';

@Module({
  controllers: [TagsController],
  providers: [TagsService,TagsRepository],
  exports: [TagsService]
})
export class TagsModule {}
