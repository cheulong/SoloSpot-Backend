export interface PlaceService {
  getAllPlaces: () => Promise<any[]>;
  createPlace: (placeData: any) => Promise<any>;
  getPlaceById: (id: string) => Promise<any>;
  updatePlaceById: (id: string, placeData: any) => Promise<any>;
  deletePlaceById: (id: string) => Promise<any>;
  deleteAllPlaces: () => Promise<any[]>;
}
