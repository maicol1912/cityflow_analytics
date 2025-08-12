import { Entity, Column, type Point } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity('cities')
export class City extends BaseEntity {
    @Column()
    name: string;

    @Column()
    country: string;

    @Column()
    gtfsStaticUrl: string;

    @Column({ nullable: true })
    gtfsRealtimeUrl: string;

    @Column({
        type: 'point',
        spatialFeatureType: 'Point',
        srid: 4326,
    })
    centerCoordinates: Point;

    @Column({ default: true })
    isActive: boolean;
}