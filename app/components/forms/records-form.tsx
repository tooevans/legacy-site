'use client'

import { useEffect, useState } from "react";

interface IConsultations {
    $id: string;
    complains: string;
    history: string;
    pressure: string;
    pulse: string;
    sugars: string;
    diagnosis: string;
    medications: string;
    user_id: string;
    $createdAt: string;
}

export function RecordsForm() {


    const [consultation, setConsultation] = useState<IConsultations[]>();
          const [isLoading, setIsLoading] = useState(true);
          const [error, setError] = useState<string | null>(null)
      
          useEffect(() => {
              const fetchConsultation = async () => {
                  setIsLoading(true);
                  try {
                      const response = await fetch('/api/consultation');
                      if (!response.ok) {
                          throw new Error('Failed to fetch consultation')
                      }
                      const data = await response.json()
                      setConsultation(data)
                  } catch (error) {
                      console.log("Error: ", error)
                      setError('Failed to load consultation. Please try again') 
                  } finally {
                      setIsLoading(false);
                  }
              };
      
              fetchConsultation();
          }, []);

    return(
        <div className="max-w-3xl mx-auto text-slate-800">
            <div className="p-6 border-b flex justify-between bg-blue-500 rounded-bl-lg rounded br-lg">
                <div className="font-bold text-white text-2xl">Past Hx:</div>
            </div> 
            
             {error && <p className="py-4 text-red-500">{error}</p>}
            {isLoading ? (
                <p>Loading Records...</p>

            ) : (
                <div >
                    {
                        consultation?.map((consultation) => (
                            <div 
                                className="p-4 my-2 rounded-md shadow-md border-b  leading-8"
                                key={consultation.$id}
                            >
                                
                                <div className="">
                                    <div className="flex justify-end"> {consultation.$createdAt}</div>
                                    <div className="font-bold">DX: {consultation.diagnosis} </div>
                                    <div> Complains:  {consultation.complains}</div>
                                    <div> HPI: {consultation.history} </div>
                                    <div>Vitals: </div>
                                    <div>BP: {consultation.pressure} </div>
                                    <div>PR: {consultation.pulse} </div>
                                    <div>RBS: {consultation.sugars} </div>
                                    <div>Prescription: {consultation.medications} </div>
                                    
                                </div>
                                <div></div>

                            </div>
                        ))
                    }
                </div>
            )}
        </div>
    )
}