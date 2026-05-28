"use client";

import Link from "next/link";

import {
  CardTitle,
  CardDescription,
  CardHeader,
  CardContent,
  CardFooter,
  Card,
} from "@/app/components/ui/card";

import { Label } from "@/app/components/ui/label";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { actions } from "@/app/data/actions";
import { useRouter } from "next/navigation";
import React, { useActionState, useState, useEffect, ChangeEvent } from "react";
import { type FormState } from "@/app/data/validation/auth"; 
import { account, ID } from "@/lib/appwriteConfig";
import NotePicker from "@/components/NotePicker";
import { Textarea } from "@heroui/input"
import { Models } from "appwrite";
import { Icon } from "lucide-react";
import { FaFileAlt, FaHeartbeat, FaList, FaMedkit } from "react-icons/fa";
import { FaFile } from "react-icons/fa6";



export function ComplainsForm() {

    
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null)
    const [name, setName] = useState('')
    const [user, setUser] = useState<Models.User<Models.Preferences> |null>(null);

    const router = useRouter();

    const [formData, setFormData] = useState(
        {
            complains: "",
            history: "",
            pressure: "",
            pulse: "",
            sugars: "",
            diagnosis: "",
            medications: "",
            user_id: user?.$id
            
        }
    );

    const handleInputChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData((prevData) => ({
            ...prevData,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!user) return;

        if (!formData.complains || 
            !formData.history ||
            !formData.pressure ||
            !formData.pulse ||
            !formData.sugars ||
            !formData.diagnosis ||
            !formData.medications 
        ) {
            setError("Please fill in all fields")
            return;
        }

        setError(null);
        setIsLoading(true)

        try {
           const response = await fetch('/api/consultation', {
            method: "POST",
            headers: {
                "Content-type" : "application/json",
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) {
            throw new Error("Failed to create record.");
        }

        router.push('/records');

        } catch (error) {
            console.log(error);
            setError("Something went wrong. Please try Again");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div >
            
                <form onSubmit={handleSubmit}>
                    <Card>
                    
                    <CardContent className={styles.content}>

                        
                        
                        <div className="flex flex-col gap-4">
                        <Label htmlFor="complains" className="">
                            <FaFile />
                            Complains:
                        </Label>
                        <textarea
                            
                            name="complains"
                            placeholder="Complains"
                            rows={3}
                            className="border rounded-md resize-none"
                            value={formData.complains}
                            onChange={handleInputChange}
                        />
                        </div>

                        <div className="flex flex-col gap-4">
                        <Label htmlFor="history">
                            <FaFileAlt />
                            History:
                        </Label>
                        <textarea
                            
                            name="history"
                            
                            rows={10}
                            placeholder="History"
                            className="py-1 px-4 border rounded-md resize-none"
                            value={formData.history}
                            onChange={handleInputChange}
                            
                        />
                        </div>

                        <div className={styles.fieldGroup}>
                            <Label htmlFor="vitals">
                                <FaHeartbeat />
                                Vitals: 
                            </Label>
                            <div className={styles.fieldGroupVitals}>
                                
                                <Input
                                    name="pressure"
                                    type="text"
                                    placeholder="Pressure"
                                    value={formData.pressure}
                                    onChange={handleInputChange}
                                />
                                
                                <Input
                                    name="pulse"
                                    type="text"
                                    placeholder="Pulse"
                                    value={formData.pulse}
                                    onChange={handleInputChange}
                                    
                                />
                                
                                <Input
                                    name="sugars"
                                    type="text"
                                    placeholder="Sugars"
                                    value={formData.sugars}
                                    onChange={handleInputChange}
                                />
                            </div>
                        
                        
                        </div>
                        <div className={styles.fieldGroup}>
                        <Label htmlFor="diagnosis"><FaFile />Diagnosis: </Label>
                        <Input
                            
                            name="diagnosis"
                            type="text"
                            placeholder="Diagnosis"
                            value={formData.diagnosis}
                            onChange={handleInputChange}
                        />
                        </div>

                        <div className={styles.fieldGroup}>
                        <Label htmlFor="medications" className="flex flex-row">
                            <FaMedkit />Prescription: 
                        </Label>
                        <textarea
                            
                            name="medications"
                            rows={3}
                            placeholder="Prescription"
                            value={formData.medications}
                            onChange={handleInputChange}
                            className="py-1 px-4 border rounded-md resize-none"
                        />
                        
                        
                        </div>
                        
                        
                         
                        
                    </CardContent>
                    <CardFooter className={styles.footer}>
                        <Button 
                            className={styles.button}
                            type="submit"
                            disabled={isLoading}
                         
                        >
                            {isLoading ? "Submitting..." : "Submit"}
                        </Button>
                    </CardFooter>
                    </Card>

                    {error && <p className="text-red-500 mt-4">{error}</p>}
                    
                </form> 
            
        
        </div>
    );
}

const styles = {
  container: "w-full max-w-3xl grid mx-auto my-auto pt-10 mb-10",
  header: "space-y-1",
  title: "text-3xl font-bold text-blue-700",
  content: "space-y-4",
  fieldGroup: "w-full grid space-y-3 mx-auto",
  footer: "flex flex-col",
  button: "w-full",
  prompt: "mt-4 text-center text-sm",
  link: "ml-2 text-blue-500",
  fieldGroupVitals: "flex flex-row justify-center gap-3",
};