import {
  Injectable
} from '@nestjs/common';

import {
  PrismaService
} from '../prisma/prisma.service';

@Injectable()

export class ReviewsService {

  constructor(

    private prisma: PrismaService

  ) {}

  async create(
    body:any,
    userId:string
  ){

    return this.prisma.review.create({

      data:{

        rating:
          body.rating,

        comment:
          body.comment,

        company:
          body.company,

        userId,
      },

      include:{
        user:true,
      },
    });
  }

  async findAll(){

    return this.prisma.review.findMany({

      include:{
        user:true,
      },

      orderBy:{
        createdAt:"desc",
      },
    });
  }
}