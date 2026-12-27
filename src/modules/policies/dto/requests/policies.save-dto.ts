import { INSURANCES_TYPES } from '../../enums/insurance.enum.js';

export class PoliciesSaveDto {
  type: INSURANCES_TYPES;
  holderId: number;
  agentId: number;
  coverage: number;
  issuedAt: Date;
  expiresAt: Date;
}
