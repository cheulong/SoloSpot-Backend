export interface PlaceRepository {
  getAll: () => Promise<any[]>;
  create: (placeData: any) => Promise<any>;
  getById: (id: string) => Promise<any>;
  updateById: (id: string, placeData: any) => Promise<any>;
  deleteById: (id: string) => Promise<any>;
  deleteAll: () => Promise<any[]>;
}
