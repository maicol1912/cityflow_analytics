import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { GtfsFeedService } from '../services/gtfs-feed.service';

@Injectable()
export class IngestionScheduler {
    private readonly logger = new Logger(IngestionScheduler.name);

    // Feeds GTFS-RT de ejemplo
    private readonly feeds = [
        {
            name: 'NYC MTA',
            url: 'https://api.mta.info/mta_gtfs_rt/gtfs_bdfm',
            cityId: 'nyc',
        },
        {
            name: 'Madrid EMT',
            url: 'https://opendata.emtmadrid.es/gtfs-rt/vehiclePosition',
            cityId: 'madrid',
        },
    ];

    constructor(private readonly gtfsFeedService: GtfsFeedService) { }

    // Ejecutar cada 30 segundos
    @Cron(CronExpression.EVERY_30_SECONDS)
    async ingestVehiclePositions() {
        this.logger.log('Starting vehicle position ingestion cycle');

        for (const feed of this.feeds) {
            try {
                const positions = await this.gtfsFeedService.fetchVehiclePositions(feed.url);
                this.logger.log(`${feed.name}: Ingested ${positions.length} positions`);

                // TODO: Aquí guardar en base de datos

            } catch (error) {
                this.logger.error(`Failed to ingest ${feed.name}: ${error.message}`);
            }
        }
    }
}