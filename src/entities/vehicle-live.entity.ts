import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity()
export class VehicleLive {

  @PrimaryColumn()
  vehicleId: string;

  @Column('float')
  soc: number;

  @Column('float')
  kwhDeliveredDc: number;

  @Column('float')
  batteryTemp: number;

  @Column()
  timestamp: Date;
}
