import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  Unique,
} from 'typeorm';
import { PromoCode } from '../../promo-codes/entities/promo-code.entity';

@Entity('activations')
@Unique(['email', 'promoCode'])
export class Activation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @ManyToOne(() => PromoCode, (promoCode) => promoCode.activations, {
    onDelete: 'CASCADE',
  })
  promoCode: PromoCode;

  @Column()
  promoCodeId: number;

  @CreateDateColumn()
  activatedAt: Date;
}
