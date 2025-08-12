import * as GtfsRealtimeBindings from 'gtfs-realtime-bindings';
import { Injectable, Logger } from '@nestjs/common';

export interface VehiclePosition {
    vehicleId: string;
    routeId: string;
    latitude: number;
    longitude: number;
    timestamp: Date;
    speed?: number;
    bearing?: number;
}

@Injectable()
export class GtfsRealtimeParser {
    private readonly logger = new Logger(GtfsRealtimeParser.name);

    async parseVehiclePositions(gtfsData: Buffer): Promise<VehiclePosition[]> {
        try {
            const feed = GtfsRealtimeBindings.transit_realtime.FeedMessage.decode(gtfsData);
            const positions: VehiclePosition[] = [];

            for (const entity of feed.entity) {
                if (entity.vehicle && entity.vehicle.position) {
                    const vehicle = entity.vehicle;
                    const position = vehicle.position;

                    positions.push({
                        vehicleId: vehicle.vehicle?.id || entity.id,
                        routeId: vehicle.trip?.routeId || 'unknown',
                        latitude: position!.latitude,
                        longitude: position!.longitude,
                        timestamp: new Date(Number(vehicle.timestamp ?? 0) * 1000),
                        speed: Number(position!.speed),
                        bearing: Number(position!.bearing),
                    });
                }
            }

            this.logger.log(`Parsed ${positions.length} vehicle positions`);
            return positions;
        } catch (error) {
            this.logger.error(`Error parsing GTFS-RT data: ${error.message}`);
            throw error;
        }
    }
}