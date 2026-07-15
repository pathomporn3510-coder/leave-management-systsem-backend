import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Leave, LeaveStatus } from './entities/leave.entity';

@Injectable()
export class LeavesService {
  constructor(
    @InjectRepository(Leave)
    private leavesRepository: Repository<Leave>,
  ) {}

  async findAll(): Promise<Leave[]> {
    return this.leavesRepository.find();
  }

  async findOne(id: string): Promise<Leave> {
    const leave = await this.leavesRepository.findOne({ where: { id } });
    if (!leave) throw new NotFoundException('Leave request not found');
    return leave;
  }

  async create(leaveData: Partial<Leave>): Promise<Leave> {
    const newLeave = this.leavesRepository.create({
      ...leaveData,
      status: 'Pending',
    });
    return this.leavesRepository.save(newLeave);
  }

  async updateStatus(id: string, status: LeaveStatus, approverName?: string, approverReason?: string): Promise<Leave> {
    const leave = await this.findOne(id);
    leave.status = status;
    if (approverName) {
      leave.approver = approverName;
    }
    if (approverReason) {
      leave.approverReason = approverReason;
    }
    return this.leavesRepository.save(leave);
  }

  async update(id: string, updateData: Partial<Leave>): Promise<Leave> {
    const leave = await this.findOne(id);
    Object.assign(leave, updateData);
    return this.leavesRepository.save(leave);
  }

  async remove(id: string): Promise<void> {
    const leave = await this.findOne(id);
    await this.leavesRepository.remove(leave);
  }
}
