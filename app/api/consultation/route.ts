import { client, account, DATABASE_NEW_ID, MED_ID } from '@/lib/appwriteConfig';
import { Databases, ID, Query } from 'appwrite';
import { NextResponse } from 'next/server';

const database = new Databases(client);

//create consultation
async function createConsultation(

    
    data: { 
        
       complains: string;
       history: string;
       pressure: string;
       pulse: string;
       sugars: string;
       diagnosis: string;
       medications: string;
    
       
    }
) {
    try {
        const response = await database.createDocument(
            process.env.NEXT_PUBLIC_DB_NEW_ID!,
            process.env.NEXT_PUBLIC_RECORDS_ID!,
            ID.unique(),
            data
        );

        return response
    } catch (error) {
        console.error('Error creating consultation', error);
        throw new Error('failed to create consiltation list')
    }
}

//fetch consultation
async function fetchConsultation() {
    
    try {
        const response = await database.listDocuments(
            DATABASE_NEW_ID,
            MED_ID,
            [Query.orderDesc("$createdAt")]
        );

        return response.documents
    } catch (error) {
        console.error('Error fetchine consultation', error);
        throw new Error('failed to fetch consiltation list')
    }
}

export async function POST(req: Request) {
    try {
        const {
          
            complains,
            history, 
            pressure,
            pulse,
            sugars,
            diagnosis,
            medications,
            
            
        } = await req.json();
        const data = { complains, history,pressure,pulse,sugars,diagnosis,medications};
        const response = await createConsultation(data);
        return NextResponse.json({message: "Consultation created"});
    } catch (error) {
        return NextResponse.json(
            {
                error: "Failed to create consultation"
            },
            {
                status: 500
            }
        );
    } 
}

export async function GET() {
    try {
        const consultation = await fetchConsultation();
        return NextResponse.json(consultation)
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch consultation" },
            { status: 500 }
        )
    }
}