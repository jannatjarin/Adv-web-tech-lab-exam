import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CourseModule } from './course/course.module';
import { ControllerController } from './controller/controller.controller';

@Module({
  imports: [CourseModule],
  controllers: [AppController, ControllerController],
  providers: [AppService],
})
export class AppModule {}
