import { IBaseEntity } from "../interfaces/base.interface.mjs";

export class BaseEntity {
  id?: string;
  createdAt?: number;
  updatedAt?: number;

  constructor({ id, createdAt, updatedAt }: IBaseEntity) {
    this.id = id;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
