import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class RecordsService {
    constructor(private prisma: PrismaService) { }

    create(data: any, userId: string) {
        return this.prisma.record.create({
            data: {
                ...data,
                date: new Date(data.date),
                createdBy: userId,
            },
        });
    }

    findAll(query: any) {
        return this.prisma.record.findMany({
            where: {
                type: query.type,
                category: query.category,
            },
        });
    }

    update(id: string, data: any) {
        return this.prisma.record.update({
            where: { id },
            data,
        });
    }

    delete(id: string) {
        return this.prisma.record.delete({
            where: { id },
        });
    }
}