import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { VehiclePosition } from '@app/common';
import { GtfsRealtimeParser } from '@app/gtfs/parsers/gtfs-realtime.parser';

@Injectable()
export class GtfsFeedService {
    private readonly logger = new Logger(GtfsFeedService.name);

    constructor(
        private readonly httpService: HttpService,
        private readonly gtfsParser: GtfsRealtimeParser,
    ) { }

    async fetchVehiclePositions(feedUrl: string): Promise<VehiclePosition[]> {
        try {
            this.logger.log(`Fetching GTFS-RT data from: ${feedUrl}`);

            const response = await firstValueFrom(
                this.httpService.get(feedUrl, {
                    responseType: 'arraybuffer',
                    timeout: 10000,
                    headers: {
                        'User-Agent': 'CityFlow-Analytics/1.0',
                    },
                }),
            );

            const buffer = Buffer.from(response.data);
            return await this.gtfsParser.parseVehiclePositions(buffer) as any;
        } catch (error) {
            this.logger.error(`Failed to fetch from ${feedUrl}: ${error.message}`);
            throw error;
        }
    }
}