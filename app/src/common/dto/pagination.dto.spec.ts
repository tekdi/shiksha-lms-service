import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { PaginationDto } from './pagination.dto';

describe('PaginationDto', () => {
  it('computes skip from page and limit when offset is not provided', async () => {
    const dto = plainToInstance(PaginationDto, { page: '2', limit: '10' });
    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
    expect(dto.skip).toBe(10);
  });

  it('uses offset directly when offset is provided', async () => {
    const dto = plainToInstance(PaginationDto, { offset: '5', limit: '10' });
    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
    expect(dto.skip).toBe(5);
  });

  it('uses explicit offset=0 over page when both are provided', async () => {
    const dto = plainToInstance(PaginationDto, {
      page: '2',
      offset: '0',
      limit: '10',
    });
    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
    expect(dto.skip).toBe(0);
  });

  it('defaults to skip=0 when no pagination params are provided', async () => {
    const dto = plainToInstance(PaginationDto, {});
    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
    expect(dto.page).toBe(1);
    expect(dto.limit).toBe(10);
    expect(dto.skip).toBe(0);
  });
});
