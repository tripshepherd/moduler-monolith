import { Module } from '@nestjs/common';
import { SocialService } from './social.service';
import { CommentService } from './comment.service';

@Module({
  providers: [SocialService, CommentService]
})
export class SocialModule {}
