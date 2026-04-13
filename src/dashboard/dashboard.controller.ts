import { Controller, Get, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { JwtGuard } from '../auth/jwt.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('dashboard')
@UseGuards(JwtGuard, RolesGuard)
export class DashboardController {
  constructor(private dashboardService: DashboardService) {}

  @Get('summary')
  @Roles('ADMIN', 'ANALYST')
  summary() {
    return this.dashboardService.summary();
  }

  @Get('category')
  @Roles('ADMIN', 'ANALYST')
  category() {
    return this.dashboardService.category();
  }
}