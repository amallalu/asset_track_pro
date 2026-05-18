import {

  Injectable,
  BadRequestException,
  UnauthorizedException

} from '@nestjs/common';

import { PrismaService }
from '../prisma/prisma.service';

import * as bcrypt
from 'bcrypt';

import { JwtService }
from '@nestjs/jwt';

@Injectable()

export class AuthService {

  constructor(

    private prisma: PrismaService,

    private jwtService: JwtService,
  ) {}

  // REGISTER

  async register(data:any){

    // CHECK USER EXISTS

    const existingUser =
      await this.prisma.user.findUnique({

        where:{
          email:data.email,
        },
      });

    if(existingUser){

      throw new BadRequestException(
        'Email already exists'
      );
    }

    // HASH PASSWORD

    const hashedPassword =
      await bcrypt.hash(
        data.password,
        10
      );

    // CREATE USER

    const user =
      await this.prisma.user.create({

        data:{

          fullName:data.fullName,

          email:data.email,

          password:hashedPassword,
        },
      });

    return {

      message:
        'Registration Successful',

      user,
    };
  }

  // LOGIN

  async login(data:any){

    const user =
      await this.prisma.user.findUnique({

        where:{
          email:data.email,
        },
      });

    if(!user){

      throw new UnauthorizedException(
        'Invalid Credentials'
      );
    }

    const valid =
      await bcrypt.compare(
        data.password,
        user.password
      );

    if(!valid){

      throw new UnauthorizedException(
        'Invalid Credentials'
      );
    }

    return {

      access_token:
        this.jwtService.sign({

          id:user.id,

          email:user.email,

          role:user.role,
        }),
    };
  }
}