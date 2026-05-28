import { createContext, useContext, useEffect, useState } from "react";
import { ID, Models } from "appwrite";
import { account } from "./appwriteConfig";

type AuthContextType = {
    user: Models.User<Models.Preferences> | null;
    
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {

    const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);


    useEffect(() => {
        getUser();
    }, [])

    const getUser = async () => {
        try {
            const session = await account.get();
            setUser(session);
        } catch (error) {
            setUser(null)
        }
    }

    return (
        <AuthContext.Provider
            value={{ user }}
        />)
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be inside of AuthProvider");
    }

    return context;
}