import { Module } from '@nestjs/common';
import { IngestionController } from './ingestion.controller';
import { IngestionService } from './ingestion.service';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MeterHistory } from '../entities/meter-history.entity';
import { VehicleHistory } from '../entities/vehicle-history.entity';
import { MeterLive } from '../entities/meter-live.entity';
import { VehicleLive } from '../entities/vehicle-live.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MeterHistory,
      VehicleHistory,
      MeterLive,
      VehicleLive,
    ]),
  ],
  controllers: [IngestionController],
  providers: [IngestionService],
})
export class IngestionModule {}
