import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setServers } from 'node:dns';

async function bootstrap() {
  setServers(['1.1.1.1']);

  const app = await NestFactory.create(AppModule);

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
