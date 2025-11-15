import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Invoice } from './invoice.entity';

@Injectable()
export class InvoicesService implements OnModuleInit {
  constructor(
    @InjectRepository(Invoice)
    private invoicesRepository: Repository<Invoice>,
  ) {}

  async onModuleInit() {
    await this.seedInvoices();
  }

  async seedInvoices() {
    const count = await this.invoicesRepository.count();
    if (count > 0) return;

    // Get user IDs - in real scenario, fetch from user service
    const userIds = [
      '11111111-1111-1111-1111-111111111111',
      '22222222-2222-2222-2222-222222222222',
      '33333333-3333-3333-3333-333333333333',
      '44444444-4444-4444-4444-444444444444',
      '55555555-5555-5555-5555-555555555555',
    ];

    const statuses = ['pending', 'paid', 'overdue', 'cancelled'];
    const descriptions = [
      'Monthly subscription fee',
      'One-time setup charge',
      'Consulting services',
      'Software license renewal',
      'Support package',
      'Training session',
      'Custom development',
      'Maintenance contract',
      'Hardware purchase',
      'Cloud infrastructure',
    ];

    const invoices = [];
    for (let i = 0; i < 50; i++) {
      invoices.push({
        userId: userIds[i % userIds.length],
        amount: Math.floor(Math.random() * 5000) + 100,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        description: descriptions[Math.floor(Math.random() * descriptions.length)],
      });
    }

    await this.invoicesRepository.save(invoices);
    console.log('50 invoices seeded successfully');
  }

  async findAll(limit: number = 10, offset: number = 0) {
    const [invoices, total] = await this.invoicesRepository.findAndCount({
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
    });
    return { invoices, total };
  }

  async findOne(id: string) {
    return this.invoicesRepository.findOne({ where: { id } });
  }

  async findByUserId(userId: string, limit: number = 10, offset: number = 0) {
    const [invoices, total] = await this.invoicesRepository.findAndCount({
      where: { userId },
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
    });
    return { invoices, total };
  }
}