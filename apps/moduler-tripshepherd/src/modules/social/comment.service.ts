import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';

@Injectable()
export class CommentService {
    constructor(private readonly prisma: PrismaService) { }

    /**
     * Post a new comment or reply.
     */
    async createComment(userId: string, entityType: string, entityId: string, body: string, parentId?: string) {
        return this.prisma.socialComment.create({
            data: {
                userId,
                entityType,
                entityId,
                body,
                parentId,
            },
        });
    }

    /**
     * Fetch comments with nested replies.
     */
    async getComments(entityType: string, entityId: string) {
        return this.prisma.socialComment.findMany({
            where: {
                entityType,
                entityId,
                parentId: null, // Get top-level comments
            },
            include: {
                replies: {
                    orderBy: {
                        createdAt: 'asc',
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }
}
