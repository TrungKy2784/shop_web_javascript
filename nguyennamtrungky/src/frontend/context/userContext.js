import React, { useEffect, createContext, useState } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState ("false");
    const [loggedInUsername, setLoggedInUsername] = useState(() => {
        if (isAuthenticated) {
            const username = localStorage.getItem('loggedInUsername');
            return username;
        } else {
            return "";
        }
    });

    useEffect(() => {
        localStorage.setItem('loggedInUsername', loggedInUsername);
    }, [loggedInUsername]);
    return (
        <UserContext.Provider value={{ loggedInUsername, setLoggedInUsername, isAuthenticated, setIsAuthenticated }}>
            {children}
        </UserContext.Provider>
    );
};

export default UserContext;
