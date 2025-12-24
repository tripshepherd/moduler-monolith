import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { PrismaService } from './prisma.service';

@Injectable()
export class OutboxService {
    private readonly logger = new Logger(OutboxService.name);

    constructor(
        private readonly prisma: PrismaService,
        @InjectQueue('outbox_events') private readonly outboxQueue: Queue,
    ) { }

    /**
     * Generic method to save an event to a domain's outbox and trigger the queue.
     * This ensures atomicity if called within a Prisma transaction.
     */
    async emit(domain: string, eventType: string, payload: any, tx?: any) {
        const client = tx || this.prisma;
        const outboxTable = `${domain}Outbox`;

        // 1. Persist to DB
        const event = await (client as any)[outboxTable].create({
            data: {
                eventType,
                payload,
            },
        });

        // 2. Add to BullMQ for immediate processing
        await this.outboxQueue.add(eventType, {
            id: event.id,
            domain,
            type: eventType,
            payload,
        });

        this.logger.log(`Outbox event emitted: ${domain}.${eventType} (${event.id})`);
        return event;
    }
}
