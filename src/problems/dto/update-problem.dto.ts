import { IsEnum, IsOptional, IsString } from 'class-validator';

export type ProblemStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type ProblemSeverity = 'LOW' | 'MEDIUM' | 'HIGH';

export class UpdateProblemDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(['PENDING', 'APPROVED', 'REJECTED'], {
    message: 'status должен быть PENDING, APPROVED или REJECTED',
  })
  status?: ProblemStatus;

  @IsOptional()
  @IsEnum(['LOW', 'MEDIUM', 'HIGH'], {
    message: 'severity должен быть LOW, MEDIUM или HIGH',
  })
  severity?: ProblemSeverity;

  @IsOptional()
  @IsString()
  moderationNote?: string;
}
