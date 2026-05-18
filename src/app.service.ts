import { Injectable } from '@nestjs/common';

import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AssetsService {

  constructor(
    private prisma: PrismaService,
  ) {}

  async findAll() {

    return this.prisma.asset.findMany({
      include:{
        assignedUser:true,
      },
    });
  }

  async create(data:any) {

    return this.prisma.asset.create({
      data,
    });
  }

  async update(
    id:string,
    data:any,
  ) {

    return this.prisma.asset.update({
      where:{ id },
      data,
    });
  }

  async delete(id:string) {

    return this.prisma.asset.delete({
      where:{ id },
    });
  }

  async assignAsset(
    assetId:string,
    userId:string,
  ) {

    return this.prisma.asset.update({

      where:{
        id:assetId,
      },

      data:{
        assignedUserId:userId,
        status:'ASSIGNED',
      },
    });
  }
}