import React, { useEffect, useContext } from "react";
import UserContext from "../../context/userContext";
import { useNavigate } from 'react-router-dom';

function LogoutUser(){
    const { setLoggedInUsername, setIsAuthenticated } = useContext(UserContext);
    const navigate = useNavigate();

    useEffect(() => {
        // Clear user data
        setLoggedInUsername("");
        setIsAuthenticated(false);
        localStorage.removeItem('loggedInUsername'); // Remove username from localStorage

        // Navigate to home page
        navigate("/");
    }, [setLoggedInUsername, setIsAuthenticated, navigate]);
    
    return (
        <div>
            <h1>Logout</h1>
        </div>
    );
}

export default LogoutUser;
