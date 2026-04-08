import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PromoCode } from './entities/promo-code.entity';
import { CreatePromoCodeDto } from './dto/create-promo-code.dto';

@Injectable()
export class PromoCodesService {
  constructor(
    @InjectRepository(PromoCode)
    private readonly promoCodeRepo: Repository<PromoCode>,
  ) {}

  async create(dto: CreatePromoCodeDto): Promise<PromoCode> {
    const exists = await this.promoCodeRepo.findOneBy({ code: dto.code });
    if (exists) {
      throw new ConflictException(`Promo code "${dto.code}" already exists`);
    }

    const promoCode = this.promoCodeRepo.create({
      ...dto,
      expiresAt: new Date(dto.expiresAt),
    });

    return this.promoCodeRepo.save(promoCode);
  }

  async findAll(): Promise<PromoCode[]> {
    return this.promoCodeRepo.find({
      relations: ['activations'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<PromoCode> {
    const promoCode = await this.promoCodeRepo.findOne({
      where: { id },
      relations: ['activations'],
    });

    if (!promoCode) {
      throw new NotFoundException(`Promo code with id ${id} not found`);
    }

    return promoCode;
  }

  async findByCode(code: string): Promise<PromoCode> {
    const promoCode = await this.promoCodeRepo.findOne({
      where: { code },
      relations: ['activations'],
    });

    if (!promoCode) {
      throw new NotFoundException(`Promo code "${code}" not found`);
    }

    return promoCode;
  }
}
