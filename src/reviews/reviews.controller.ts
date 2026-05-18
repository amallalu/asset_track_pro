import {

  Controller,

  Get,

  Post,

  Body,

  Req,

  UseGuards

} from '@nestjs/common';

import {

  JwtAuthGuard

} from '../auth/jwt-auth.guard';

import {

  ReviewsService

} from './reviews.service';

@Controller('reviews')

export class ReviewsController {

  constructor(

    private reviewsService:
    ReviewsService

  ) {}

  @UseGuards(JwtAuthGuard)

  @Post()

  create(

    @Body() body:any,

    @Req() req:any

  ){

    return this.reviewsService.create(

      body,

      req.user.userId
    );
  }

  @Get()

  findAll(){

    return this.reviewsService.findAll();
  }
}