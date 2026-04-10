import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const post = await this.prisma.post.findUnique({ where: { id } });
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  create(postData: { title: string; content: string }) {
    return this.prisma.post.create({ data: postData });
  }

  async update(id: number, postData: { title?: string; content?: string }) {
    await this.findOne(id); // Ensure it exists
    return this.prisma.post.update({
      where: { id },
      data: postData,
    });
  }

  async remove(id: number) {
    const post = await this.findOne(id);
    return this.prisma.post.delete({ where: { id: post.id } });
  }
}
