import { Entity, Column, ManyToOne, JoinColumn, Index, type Point } from 'typeorm';
import { BaseEntity } from './base.entity';
import { City } from './city.entity';

@Entity('vehicle_positions')
@Index(['vehicleId', 'timestamp'])
@Index(['routeId', 'timestamp'])
export class VehiclePosition extends BaseEntity {
    @Column()
    vehicleId: string;

    @Column()
    routeId: string;

    @Column('decimal', { precision: 10, scale: 8 })
    latitude: number;

    @Column('decimal', { precision: 11, scale: 8 })
    longitude: number;

    @Column({
        type: 'point',
        spatialFeatureType: 'Point',
        srid: 4326,
    })
    coordinates: Point;

    @Column()
    timestamp: Date;

    @Column('decimal', { precision: 5, scale: 2, nullable: true })
    speed: number;

    @Column('decimal', { precision: 5, scale: 2, nullable: true })
    bearing: number;

    @ManyToOne(() => City)
    @JoinColumn()
    city: City;

    @Column()
    cityId: string;
}