import { Injectable } from @netstjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}
  async create(createUserDto: CreateUserDto): Promise<User> {
    const user = this.userRepository.create(createUserDto);
    return this.userRepository.save(user);
  }
  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }
  async findOne(id: string): Promise<User> {
    return await this.userRepository.findOneBy({ where : { id } });
  }
  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.userRepository.findOneBy({ id });
    if (!user) {
        throw new Error ("User not found");
    }

    this.userRepository.update(id, updateUserDto);
    const updatedUser = await this.userRepository.save(user);
    return updatedUser;
  }
  async remove(id: string): Promise<void> {
    await this.userRepository.delete(id);
  }

}