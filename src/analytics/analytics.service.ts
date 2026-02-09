import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { MeterHistory } from '../entities/meter-history.entity';
import { VehicleHistory } from '../entities/vehicle-history.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(MeterHistory)
    private meterRepo: Repository<MeterHistory>,

    @InjectRepository(VehicleHistory)
    private vehicleRepo: Repository<VehicleHistory>,
  ) {}

  async getPerformance(vehicleId: string) {

    // last 24 hours filter
    const now = new Date();
    const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const vehicles = await this.vehicleRepo.find({
      where: {
        vehicleId,
        timestamp: Between(last24h, now),
      },
    });

    const meters = await this.meterRepo.find({
      where: {
        timestamp: Between(last24h, now),
      },
    });

    const totalDc = vehicles.reduce((sum, v) => sum + v.kwhDeliveredDc, 0);
    const totalAc = meters.reduce((sum, m) => sum + m.kwhConsumedAc, 0);

    const avgTemp =
      vehicles.reduce((sum, v) => sum + v.batteryTemp, 0) /
      (vehicles.length || 1);

    const efficiency = totalAc ? totalDc / totalAc : 0;

    return {
      totalAc,
      totalDc,
      efficiency,
      avgTemp,
    };
  }
}
