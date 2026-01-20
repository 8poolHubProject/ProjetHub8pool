import { PoolType } from "../Pool.js";

export interface PoolCreatedPayload {
    id: number;
    name: string;
    type: PoolType;
    status: boolean;
}