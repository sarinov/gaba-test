import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Activation } from './entities/activation.entity';
import { ActivationsService } from './activations.service';
import { ActivationsController } from './activations.controller';
import { PromoCodesModule } from '../promo-codes/promo-codes.module';

@Module({
  imports: [TypeOrmModule.forFeature([Activation]), PromoCodesModule],
  controllers: [ActivationsController],
  providers: [ActivationsService],
})
export class ActivationsModule {}
