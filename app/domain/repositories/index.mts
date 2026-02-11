export interface IBaseRepositories<T, CreateDTO, UpdateDTO> {
  create: (data: CreateDTO) => Promise<T>;
  getAll: () => Promise<T[]>;
  getById: (id: string) => Promise<T>;
  update: (id: string, data: UpdateDTO) => Promise<T>;
  delete: (id: string) => Promise<T>;
}
