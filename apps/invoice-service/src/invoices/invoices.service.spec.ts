import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InvoicesService } from './invoices.service';
import { Invoice } from './invoice.entity';

describe('InvoicesService', () => {
  let service: InvoicesService;
  let repository: Repository<Invoice>;

  const mockInvoice = {
    id: '1',
    userId: 'user-1',
    amount: 1000,
    status: 'paid',
    description: 'Test invoice',
    createdAt: new Date(),
  };

  const mockRepository = {
    count: jest.fn(),
    save: jest.fn(),
    findAndCount: jest.fn(),
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvoicesService,
        {
          provide: getRepositoryToken(Invoice),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<InvoicesService>(InvoicesService);
    repository = module.get<Repository<Invoice>>(getRepositoryToken(Invoice));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return paginated invoices', async () => {
      const invoices = [mockInvoice];
      mockRepository.findAndCount.mockResolvedValue([invoices, 1]);

      const result = await service.findAll(10, 0);

      expect(result).toEqual({ invoices, total: 1 });
      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        take: 10,
        skip: 0,
        order: { createdAt: 'DESC' },
      });
    });
  });

  describe('findByUserId', () => {
    it('should return invoices for a specific user', async () => {
      const invoices = [mockInvoice];
      mockRepository.findAndCount.mockResolvedValue([invoices, 1]);

      const result = await service.findByUserId('user-1', 10, 0);

      expect(result).toEqual({ invoices, total: 1 });
      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: { userId: 'user-1' },
        take: 10,
        skip: 0,
        order: { createdAt: 'DESC' },
      });
    });
  });
});
