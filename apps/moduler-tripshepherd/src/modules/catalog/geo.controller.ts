import { Controller, Get, Query } from '@nestjs/common';
import { GeoService } from './geo.service';

@Controller('catalog/geo')
export class GeoController {
    constructor(private readonly geoService: GeoService) { }

    @Get('cities')
    async searchCities(@Query('q') query: string) {
        if (!query) return [];
        return this.geoService.findCities(query);
    }

    @Get('regions')
    async getRegions() {
        return this.geoService.getRegions();
    }
}
