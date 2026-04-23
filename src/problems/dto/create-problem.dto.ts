import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';

export type ProblemSeverity = 'LOW' | 'MEDIUM' | 'HIGH';

export class CreateProblemDto {
  @IsUUID()
  waterBodyId: string;

  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsEnum(['LOW', 'MEDIUM', 'HIGH'], {
    message: 'severity должен быть LOW, MEDIUM или HIGH',
  })
  severity?: ProblemSeverity;
}
