import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';

@Injectable()
export class AvailabilityService {
    private readonly logger = new Logger(AvailabilityService.name);

    constructor(private readonly prisma: PrismaService) { }

    /**
     * Materialize availability slots for an experience based on patterns.
     * "each slot is a separate entry in the database"
     */
    async generateSlots(experienceId: string, startDate: Date, endDate: Date) {
        const rules = await this.prisma.availabilityRule.findMany({
            where: { experienceId },
        });

        this.logger.log(`Generating slots for experience ${experienceId} from ${startDate} to ${endDate}`);

        // Logic to iterate through dates and create AvailabilitySlot records
        // based on AvailabilityRule patterns would go here.
    }

    /**
     * Get all slots for an experience within a date range.
     */
    async getSlots(experienceId: string, startDate: Date, endDate: Date) {
        return this.prisma.availabilitySlot.findMany({
            where: {
                experienceId,
                startTime: {
                    gte: startDate,
                    lte: endDate,
                },
            },
            orderBy: {
                startTime: 'asc',
            },
        });
    }

    /**
     * Lock a slot during the booking process.
     */
    async lockSlot(slotId: string) {
        return this.prisma.availabilitySlot.update({
            where: { id: slotId },
            data: { status: 'LOCKED' },
        });
    }
}
