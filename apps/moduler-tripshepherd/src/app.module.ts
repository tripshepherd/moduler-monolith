import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Infrastructure
import { PrismaModule } from './common/prisma.module';
import { RedisModule } from './common/redis.module';
import { QueuesModule } from './common/queues.module';

// Domains
import { IamModule } from './modules/iam/iam.module';
import { PlatformModule } from './modules/platform/platform.module';
import { CatalogModule } from './modules/catalog/catalog.module';
import { CustomerModule } from './modules/customer/customer.module';
import { BookingModule } from './modules/booking/booking.module';
import { OpsModule } from './modules/ops/ops.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { CommunicationsModule } from './modules/communications/communications.module';
import { MarketingModule } from './modules/marketing/marketing.module';
import { ReviewsModule } from './modules/reviews/reviews.module';
import { SocialModule } from './modules/social/social.module';
import { SupportModule } from './modules/support/support.module';
import { IntelligenceModule } from './modules/intelligence/intelligence.module';
import { AuditModule } from './modules/audit/audit.module';

@Module({
  imports: [
    // Global Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Global Infrastructure
    PrismaModule,
    RedisModule,
    QueuesModule,

    // Domain Modules
    IamModule,
    PlatformModule,
    CatalogModule,
    CustomerModule,
    BookingModule,
    OpsModule,
    PaymentsModule,
    CommunicationsModule,
    MarketingModule,
    ReviewsModule,
    SocialModule,
    SupportModule,
    IntelligenceModule,
    AuditModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
