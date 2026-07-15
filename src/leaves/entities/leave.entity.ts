import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

export type LeaveStatus = "Pending" | "Approved" | "Rejected";

@Entity('leave_requests')
export class Leave {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string; // The username of the submitter

  @Column()
  type: string; // Annual, Sick, etc.

  @Column()
  startDate: string;

  @Column()
  endDate: string;

  @Column('text')
  reason: string;

  @Column({ nullable: true })
  startFormat?: string;

  @Column({ nullable: true })
  endFormat?: string;

  @Column({ type: 'varchar', default: 'Pending' })
  status: LeaveStatus;

  @CreateDateColumn()
  createdAt: string;

  @Column({ nullable: true })
  approver?: string;
  
  @Column({ nullable: true, type: 'text' })
  approverReason?: string;
}
