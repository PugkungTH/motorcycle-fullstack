import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MotorcyclesModule } from './motorcycles/motorcycles.module';

@Module({
  imports: [MotorcyclesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
