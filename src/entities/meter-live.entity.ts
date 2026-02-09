import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity()
export class MeterLive {

  @PrimaryColumn()
  meterId: string;

  @Column('float')
  kwhConsumedAc: number;

  @Column('float')
  voltage: number;

  @Column()
  timestamp: Date;
}
