import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LeavesModule } from './leaves/leaves.module';
import { Leave } from './leaves/entities/leave.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'leave_management',
      entities: [Leave],
      synchronize: true, // Auto-create tables (only for development)
      charset: 'utf8mb4',
    }),
    LeavesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
