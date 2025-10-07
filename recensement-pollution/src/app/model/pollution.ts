import { TypePollution } from "./type-pollution";

export class Pollution {
    titre:String;
    typePollution:TypePollution;
    description:String;
    dateObservation:Date;
    lieu:String;
    latitude:number;
    longitude:number;
    image?:File;

    constructor(titre:String, typePollution:TypePollution, description:String,
        dateObservation:Date, lieu:String, latitude:number, longitude:number, image?:File
    ) {
        this.titre = titre;
        this.typePollution = typePollution;
        this.description = description;
        this.dateObservation = dateObservation;
        this.lieu = lieu;
        this.latitude = latitude;
        this.longitude = longitude;
        this.image = image;
    }
}