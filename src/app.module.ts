import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngestionModule } from './ingestion/ingestion.module';

import { MeterHistory } from './entities/meter-history.entity';
import { VehicleHistory } from './entities/vehicle-history.entity';
import { MeterLive } from './entities/meter-live.entity';
import { VehicleLive } from './entities/vehicle-live.entity';
import { AnalyticsModule } from './analytics/analytics.module';



@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: 5432,
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || 'postgres',
      database: process.env.DB_NAME || 'ingestion',
      entities: [
        MeterHistory,
        VehicleHistory,
        MeterLive,
        VehicleLive,
      ],
      synchronize: true,
    }),
    IngestionModule,
    AnalyticsModule,
  ],
})
export class AppModule {}
