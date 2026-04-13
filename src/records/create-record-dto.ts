import { IsNumber, IsEnum, IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateRecordDto {
  @IsNumber()
  amount!: number;

  @IsEnum(['INCOME', 'EXPENSE'])
  type!: 'INCOME' | 'EXPENSE';

  @IsString()
  category!: string;

  @IsOptional()
  @IsString()
  note?: string;

  @IsDateString()
  date!: string;
}