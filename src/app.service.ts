import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { Db } from 'mongodb';
import config from './config';

@Injectable()
export class AppService {
  constructor(
    @Inject('MONGO') private database: Db,
    @Inject(config.KEY) private configServ: ConfigType<typeof config>,
  ) {}

  getTask() {
    const tasksCollection = this.database.collection('tasks');
    return tasksCollection.find().toArray();
  }

  getHello(): string {
    return 'Hello World!';
  }

  getGuardOn(): string {
    return 'Guards On!';
  }
}
