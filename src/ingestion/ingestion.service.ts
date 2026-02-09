import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { MeterHistory } from '../entities/meter-history.entity';
import { VehicleHistory } from '../entities/vehicle-history.entity';
import { MeterLive } from '../entities/meter-live.entity';
import { VehicleLive } from '../entities/vehicle-live.entity';

@Injectable()
export class IngestionService {
  constructor(
    @InjectRepository(MeterHistory)
    private meterHistoryRepo: Repository<MeterHistory>,

    @InjectRepository(VehicleHistory)
    private vehicleHistoryRepo: Repository<VehicleHistory>,

    @InjectRepository(MeterLive)
    private meterLiveRepo: Repository<MeterLive>,

    @InjectRepository(VehicleLive)
    private vehicleLiveRepo: Repository<VehicleLive>,
  ) {}

  async handleIngest(data: any) {

    // 🔹 METER DATA
    if (data.meterId) {

      // history insert
      await this.meterHistoryRepo.save(data);

      // live upsert
      await this.meterLiveRepo.save({
        meterId: data.meterId,
        kwhConsumedAc: data.kwhConsumedAc,
        voltage: data.voltage,
        timestamp: data.timestamp,
      });

      return { message: 'Meter saved (history + live)' };
    }

    // 🔹 VEHICLE DATA
    if (data.vehicleId) {

      await this.vehicleHistoryRepo.save(data);

      await this.vehicleLiveRepo.save({
        vehicleId: data.vehicleId,
        soc: data.soc,
        kwhDeliveredDc: data.kwhDeliveredDc,
        batteryTemp: data.batteryTemp,
        timestamp: data.timestamp,
      });

      return { message: 'Vehicle saved (history + live)' };
    }

    return { message: 'Unknown format' };
  }
}
