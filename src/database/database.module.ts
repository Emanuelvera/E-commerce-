import { Global, Module } from '@nestjs/common';

const APIKEY = 'DEV-123';
const APIKEYPROD = 'PROD-123';

@Global()
@Module({
  providers: [
    {
      provide: 'APIKEY',
      useValue: process.env.NODE_ENV === 'prod' ? APIKEYPROD : APIKEY,
    },
  ],
  exports: ['APIKEY'],
})
export class DatabaseModule {}
