import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LeavesService } from './leaves.service';
import { Leave, LeaveStatus } from './entities/leave.entity';

@Controller('leaves')
export class LeavesController {
  constructor(private readonly leavesService: LeavesService) {}

  @Post()
  create(@Body() leaveData: Partial<Leave>) {
    return this.leavesService.create(leaveData);
  }

  @Get()
  findAll() {
    return this.leavesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.leavesService.findOne(id);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string, 
    @Body('status') status: LeaveStatus,
    @Body('approverName') approverName?: string,
    @Body('approverReason') approverReason?: string
  ) {
    return this.leavesService.updateStatus(id, status, approverName, approverReason);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateData: Partial<Leave>) {
    return this.leavesService.update(id, updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.leavesService.remove(id);
  }
}
