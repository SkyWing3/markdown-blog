import { Controller, Get, Post, Put, Body, Param, Delete } from '@nestjs/common';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(+id);
  }

  @Post()
  create(@Body() postData: { title: string; content: string }) {
    return this.postsService.create(postData);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() postData: { title?: string; content?: string }) {
    return this.postsService.update(+id, postData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.remove(+id);
  }
}
