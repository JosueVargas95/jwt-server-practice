export interface IMapper<T> {
  toORM: () => T;
  toDomain: () => T;
}
