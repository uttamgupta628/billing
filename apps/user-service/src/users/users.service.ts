import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    await this.seedUsers();
  }

  async seedUsers() {
    const count = await this.usersRepository.count();
    if (count > 0) return;

    const users = [
      { email: 'john.doe@example.com', name: 'John Doe', password: 'password123' },
      { email: 'jane.smith@example.com', name: 'Jane Smith', password: 'password123' },
      { email: 'bob.wilson@example.com', name: 'Bob Wilson', password: 'password123' },
      { email: 'alice.johnson@example.com', name: 'Alice Johnson', password: 'password123' },
      { email: 'charlie.brown@example.com', name: 'Charlie Brown', password: 'password123' },
      { email: 'david.lee@example.com', name: 'David Lee', password: 'password123' },
      { email: 'emma.davis@example.com', name: 'Emma Davis', password: 'password123' },
      { email: 'frank.miller@example.com', name: 'Frank Miller', password: 'password123' },
      { email: 'grace.taylor@example.com', name: 'Grace Taylor', password: 'password123' },
      { email: 'henry.anderson@example.com', name: 'Henry Anderson', password: 'password123' },
    ];

    for (const userData of users) {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      await this.usersRepository.save({
        ...userData,
        password: hashedPassword,
      });
    }

    console.log('Users seeded successfully');
  }

  async findAll(limit: number = 10, offset: number = 0) {
    const [users, total] = await this.usersRepository.findAndCount({
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
    });
    return { users, total };
  }

  async findOne(id: string) {
    return this.usersRepository.findOne({ where: { id } });
  }

  async validateUser(email: string, password: string) {
    const user = await this.usersRepository.findOne({ where: { email } });
    if (!user) {
      return { valid: false, user: null };
    }

    const isValid = await bcrypt.compare(password, user.password);
    return { valid: isValid, user: isValid ? user : null };
  }
}