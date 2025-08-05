import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TagsModule } from './tags/tags.module';
import { ContactsModule } from './contacts/contacts.module';
import { ContactTagsModule } from './contact_tags/contact_tags.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import  { dataSourceOptions } from './config/datasource';

@Module({
  imports: [TagsModule, ContactsModule, ContactTagsModule,TypeOrmModule.forRoot(dataSourceOptions)],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
