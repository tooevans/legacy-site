import { createContext, useContext, useEffect, useState } from "react";
import { ID, Models } from "appwrite";
import { account } from "./appwriteConfig";


export function AuthUser() {

    const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);


    useEffect(() => {
        getUser();
    }, [user])

    const getUser = async () => {
        try {
            const session = await account.get();
            setUser(session);
        } catch (error) {
            setUser(null)
        }
    }
   
}