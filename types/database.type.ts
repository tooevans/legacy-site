import { Models } from "appwrite";

export interface Record extends Models.Document {

    complains: string,
    history: string,
    pressure: string,
    pulse: string,
    sugars: string,
    diagnosis: string,
    medications: string,
    user_id: string,

}