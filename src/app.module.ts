import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { CustomersModule } from './customers/customers.module';
// import { UseModule } from './interfaces/use/use.module';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'nestmysql',
      synchronize: true,
      retryAttempts: 0,
      autoLoadEntities: true,
      //entities: [AuditTrail], // Add the AuditTrail entity here
    }),
    UsersModule,
    CustomersModule,
    AuthModule,
    // UseModule,
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
