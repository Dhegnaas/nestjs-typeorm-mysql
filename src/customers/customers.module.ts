import { Module } from '@nestjs/common';
import { CustomersService } from 'src/customers/customers.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from 'src/customers/entities/customer.entity';
import { CreateCustomerDto } from 'src/customers/dto/create-customer.dto';
import { CustomersController } from 'src/customers/customers.controller';
// import { AuditTrailModule } from '../audit-trail/audit-trail.module';
// import { GlobalTraitsModule } from 'src/helpers/global/global-traits.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Customer]), // ✅ provide Customer repository
  ],
  // imports: [TypeOrmModule.forFeature([Customer]), CreateCustomerDto, GlobalTraitsModule],
  controllers: [CustomersController],
  providers: [CustomersService],
  exports: [CustomersService]
})
export class CustomersModule {}
