import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { OutboxService } from '../../common/outbox.service';

@Injectable()
export class ExperienceService {
    private readonly logger = new Logger(ExperienceService.name);

    constructor(
        private readonly prisma: PrismaService,
        private readonly outbox: OutboxService,
    ) { }

    async findAll() {
        return this.prisma.experience.findMany({
            include: {
                city: true,
                media: {
                    include: {
                        media: true,
                    },
                },
            },
        });
    }

    async findOne(slug: string) {
        return this.prisma.experience.findUnique({
            where: { slug },
            include: {
                city: true,
                itineraries: true,
                priceTiers: true,
                availabilityRules: true,
                media: {
                    include: {
                        media: true,
                    },
                },
            },
        });
    }

    /**
     * Example of creating an experience with an outbox event.
     */
    async create(data: any) {
        return this.prisma.$transaction(async (tx) => {
            const experience = await tx.experience.create({ data });

            await this.outbox.emit(
                'catalog',
                'EXPERIENCE_CREATED',
                { id: experience.id, slug: experience.slug },
                tx,
            );

            return experience;
        });
    }
}
