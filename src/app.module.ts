import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PromoCodesModule } from './promo-codes/promo-codes.module';
import { ActivationsModule } from './activations/activations.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'promo_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    PromoCodesModule,
    ActivationsModule,
  ],
})
export class AppModule {}
