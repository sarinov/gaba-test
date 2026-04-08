import {
  Injectable,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Activation } from './entities/activation.entity';
import { PromoCodesService } from '../promo-codes/promo-codes.service';
import { ActivateDto } from './dto/activate.dto';

@Injectable()
export class ActivationsService {
  constructor(
    @InjectRepository(Activation)
    private readonly activationRepo: Repository<Activation>,
    private readonly promoCodesService: PromoCodesService,
    private readonly dataSource: DataSource,
  ) {}

  async activate(dto: ActivateDto): Promise<Activation> {
    return this.dataSource.transaction(async (manager) => {
      const promoCode = await this.promoCodesService.findByCode(dto.code);

      if (new Date() > new Date(promoCode.expiresAt)) {
        throw new BadRequestException('Promo code has expired');
      }

      const activationCount = await manager.count(Activation, {
        where: { promoCodeId: promoCode.id },
      });

      if (activationCount >= promoCode.maxActivations) {
        throw new BadRequestException('Activation limit reached');
      }

      const existing = await manager.findOne(Activation, {
        where: { email: dto.email, promoCodeId: promoCode.id },
      });

      if (existing) {
        throw new ConflictException('This email already activated this promo code');
      }

      const activation = manager.create(Activation, {
        email: dto.email,
        promoCode,
      });

      return manager.save(activation);
    });
  }

  async findAll(): Promise<Activation[]> {
    return this.activationRepo.find({
      relations: ['promoCode'],
      order: { activatedAt: 'DESC' },
    });
  }
}
