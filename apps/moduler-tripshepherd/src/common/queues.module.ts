import { Module, Global } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { OutboxService } from './outbox.service';
import { OutboxProcessor } from './outbox.processor';

@Global()
@Module({
    imports: [
        BullModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                connection: {
                    host: configService.get('QUEUE_REDIS_HOST', 'localhost'),
                    port: parseInt(configService.get('QUEUE_REDIS_PORT', '6379'), 10),
                },
            }),
        }),
        BullModule.registerQueue({
            name: 'outbox_events',
        }),
        BullModule.registerQueue({
            name: 'communications',
        }),
    ],
    providers: [OutboxService, OutboxProcessor],
    exports: [BullModule, OutboxService],
})
export class QueuesModule { }
