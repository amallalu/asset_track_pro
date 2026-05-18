import { Module } from '@nestjs/common';

import { ConfigModule }
from '@nestjs/config';

import { PrismaModule }
from './prisma/prisma.module';

import { AuthModule }
from './auth/auth.module';

import { AssetsModule }
from './assets/assets.module';

import { ReviewsModule }
from './reviews/reviews.module';

@Module({

  imports: [

    ConfigModule.forRoot({

      isGlobal:true,
    }),

    PrismaModule,

    AuthModule,

    AssetsModule,

    ReviewsModule,
  ],
})

export class AppModule {}