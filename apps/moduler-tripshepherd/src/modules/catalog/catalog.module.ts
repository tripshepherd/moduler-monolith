import { Module } from '@nestjs/common';
import { ExperienceService } from './experience.service';
import { ExperienceController } from './experience.controller';
import { GeoService } from './geo.service';
import { GeoController } from './geo.controller';
import { AvailabilityService } from './availability.service';

@Module({
  providers: [ExperienceService, GeoService, AvailabilityService],
  controllers: [ExperienceController, GeoController],
})
export class CatalogModule { }
