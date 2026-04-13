import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async summary() {
    const income = await this.prisma.record.aggregate({
      where: { type: 'INCOME' },
      _sum: { amount: true },
    });

    const expense = await this.prisma.record.aggregate({
      where: { type: 'EXPENSE' },
      _sum: { amount: true },
    });

    return {
      totalIncome: income._sum.amount || 0,
      totalExpense: expense._sum.amount || 0,
      netBalance:
        (income._sum.amount || 0) - (expense._sum.amount || 0),
    };
  }

  async category() {
    return this.prisma.record.groupBy({
      by: ['category'],
      _sum: { amount: true },
    });
  }
}