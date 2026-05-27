import React from "react";
import './assets/css/layoutsite.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { Outlet } from 'react-router-dom';
import Header from "./partial/header";
import Footer from "./partial/footer";


function Index() {
    return (
        <div className="body">
            <div className="section_header bg-light py-2 fixed-top">
                <Header />
            </div>
            <div className="content" style={{ paddingTop: '4rem' }}> {/* Adjust paddingTop based on header height */}
                
                <Outlet />
            </div>
            <div className="footer mt-auto">
                <Footer />
            </div>
        </div>
    );
}

export default Index;
