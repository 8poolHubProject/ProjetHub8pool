import { PoolType } from "../Pool.js";

export interface PoolUpdatedPayload {
    name?: string;
    type?: PoolType;
    status?: boolean;
}