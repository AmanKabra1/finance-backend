import {
    Controller,
    Post,
    Get,
    Patch,
    Delete,
    Body,
    Param,
    Query,
    Req,
    UseGuards,
} from '@nestjs/common';
import { RecordsService } from './records.service';
import { JwtGuard } from '../auth/jwt.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CreateRecordDto } from './create-record-dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Records')
@ApiBearerAuth()
@Controller('records')
@UseGuards(JwtGuard, RolesGuard)
export class RecordsController {
    constructor(private recordsService: RecordsService) { }

    @Post()
    @Roles('ADMIN')
    create(@Body() body: CreateRecordDto, @Req() req) {
        return this.recordsService.create(body, req.user.userId);
    }

    @Get()
    @Roles('ADMIN', 'ANALYST', 'VIEWER')
    findAll(@Query() query) {
        return this.recordsService.findAll(query);
    }

    @Patch(':id')
    @Roles('ADMIN')
    update(@Param('id') id: string, @Body() body) {
        return this.recordsService.update(id, body);
    }

    @Delete(':id')
    @Roles('ADMIN')
    delete(@Param('id') id: string) {
        return this.recordsService.delete(id);
    }
}