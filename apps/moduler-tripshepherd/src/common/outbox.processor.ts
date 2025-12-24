import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { PrismaService } from './prisma.service';

@Processor('outbox_events')
export class OutboxProcessor extends WorkerHost {
    private readonly logger = new Logger(OutboxProcessor.name);

    constructor(private readonly prisma: PrismaService) {
        super();
    }

    async process(job: Job<any, any, string>): Promise<any> {
        const { id, domain, type, payload } = job.data;
        this.logger.log(`Processing outbox job: ${domain}.${type} (${id})`);

        try {
            // 1. Dispatch to external bus / internal logic
            await this.handleEvent(domain, type, payload);

            // 2. Mark as processed in DB
            const outboxTable = `${domain}Outbox`;
            await (this.prisma as any)[outboxTable].update({
                where: { id },
                data: {
                    processed: true,
                    processedAt: new Date(),
                },
            });

            this.logger.log(`Outbox event ${id} successfully processed`);
        } catch (error) {
            this.logger.error(`Failed to process outbox event ${id}: ${error.message}`);
            throw error; // Let BullMQ handle retries
        }
    }

    private async handleEvent(domain: string, type: string, payload: any) {
        // Boilerplate for dispatching to SNS/SQS or triggering other services
        this.logger.debug(`Dispatching ${type} to internal event bus...`);
        // Example: this.eventBus.publish(new GenericDomainEvent(domain, type, payload));
        await new Promise(resolve => setTimeout(resolve, 50)); // Simulating I/O
    }
}
