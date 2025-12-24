import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { RedisService } from '../../common/redis.service';

@Injectable()
export class GeoService {
    private readonly logger = new Logger(GeoService.name);

    constructor(
        private readonly prisma: PrismaService,
        private readonly redis: RedisService,
    ) { }

    /**
     * Search for cities with Redis caching fallback.
     * If not in cache, query DB and populate cache.
     */
    async findCities(query: string) {
        const cacheKey = `geo:cities:search:${query.toLowerCase()}`;

        // 1. Try Cache
        const cached = await this.redis.get<any[]>(cacheKey);
        if (cached) {
            this.logger.log(`Cache hit for city search: ${query}`);
            return cached;
        }

        // 2. Query Database (Catalog Domain)
        this.logger.log(`Cache miss for city search: ${query}. Querying DB...`);
        const cities = await this.prisma.city.findMany({
            where: {
                name: {
                    contains: query,
                    mode: 'insensitive',
                },
            },
            include: {
                region: {
                    include: {
                        country: true,
                    },
                },
            },
            take: 10,
        });

        // 3. Populate Cache (TTL 1 hour)
        await this.redis.set(cacheKey, cities, 3600);

        return cities;
    }

    /**
     * Get all regions for the geo-location selector.
     */
    async getRegions() {
        const cacheKey = 'geo:regions:all';
        const cached = await this.redis.get<any[]>(cacheKey);
        if (cached) return cached;

        const regions = await this.prisma.region.findMany({
            include: {
                country: true,
                cities: true,
            },
        });

        await this.redis.set(cacheKey, regions, 3600);
        return regions;
    }
}
