import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Activation } from '../../activations/entities/activation.entity';

@Entity('promo_codes')
export class PromoCode {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  code: string;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  discount: number;

  @Column()
  maxActivations: number;

  @Column({ type: 'timestamp' })
  expiresAt: Date;

  @OneToMany(() => Activation, (activation) => activation.promoCode)
  activations: Activation[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
