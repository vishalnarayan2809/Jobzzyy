import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Silk from '../components/Silk/Silk.jsx'

export default function Layout(){
    return (
        <div className="layout">
            <div className="background-container">
                <Silk
                  speed={10}
                  scale={1}
                  color="#4d64caff"
                  noiseIntensity={1.5}
                  rotation={0}
                />
            </div>
            <div className="content-container">
                <Header />
                <main className="main-content">
                    <Outlet />
                </main>
                <Footer />
            </div>
        </div>
    );
}