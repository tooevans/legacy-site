import { Client, Account, Databases} from 'appwrite';

export const client = new Client()
    .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
    .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!); 

export const account = new Account(client);
export { ID } from 'appwrite';

export const databases = new Databases(client)



export const DATABASE_NEW_ID = process.env.NEXT_PUBLIC_DB_NEW_ID!;
export const MED_ID = process.env.NEXT_PUBLIC_RECORDS_ID!;

export interface RealTimeResponse {
    events: string[];
    payload: any;
}