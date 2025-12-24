import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ExperienceService } from './experience.service';

@Controller('catalog/experiences')
export class ExperienceController {
    constructor(private readonly experienceService: ExperienceService) { }

    @Get()
    async findAll() {
        return this.experienceService.findAll();
    }

    @Get(':slug')
    async findOne(@Param('slug') slug: string) {
        return this.experienceService.findOne(slug);
    }

    @Post()
    async create(@Body() data: any) {
        return this.experienceService.create(data);
    }
}
