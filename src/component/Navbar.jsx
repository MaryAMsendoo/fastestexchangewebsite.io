import { useState } from "react";
import { IonIcon } from "@ionic/react";
import { menuOutline, closeOutline } from "ionicons/icons";
import logo from "./assets/images/logo.png";
import uk from "./assets/images/uk-logo.png";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    return (
        <header className="bg-white py-6 overflow-x-hidden mb-8">
            <nav className="flex justify-between bg-white shadow-md items-center py-6 md:px-[9%] px-[8%] w-full mx-0 px-4 md:px-4 z-[9999] fixed top-0 left-0">
                <div className="cursor-pointer">
                    <NavLink>
                        <img src={logo} alt="logo" className="w-[100px]" />
                    </NavLink>
                </div>

                <div className={`nav-links duration-500 md:static absolute md:min-h-fit min-h-[60vh] left-0 ${menuOpen ? "top-[80%] min-h-[30vh] backdrop-blur-md white/30 gz-10 py-4" : "top-[-900%]"} md:w-auto w-full flex items-center px-5`}>
                    <div className="pl-12 flex md:flex-row flex-col md:items-center md:gap-[4vw] gap-6 w-full justify-between">
                        <ul className="flex md:flex-row flex-col md:pr-16 md:items-center md:gap-[4vw] gap-4">
                            <li>
                                <NavLink to="/home" className="">
                                    Home
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="/about">
                                    About
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/contact">
                                    Contact
                                </NavLink>
                            </li>
                        </ul>

                        <ul className="flex md:flex-row flex-col md:items-center md:gap-[1vw] gap-4">
                            <li>
                                <NavLink to="" >
                                    <div className="flex gap-1 pt">
                                        <img src={uk} alt="en" className="pt-1 w-[20px] h-[20px]" />
                                        <span className="text-sm text-[.8ren] font-[500]">EN</span>
                                    </div>
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="">
                                    Login
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="" style={{ backgroundColor: "var(--primary-color)" }} className="text-white px-4 py-2 rounded-md">
                                    Register
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="flex items-center gap-6 md:hidden">
                    <IonIcon
                        icon={menuOpen ? closeOutline : menuOutline}
                        className="text-3xl cursor-pointer text-gray-800"
                        onClick={toggleMenu}
                    />
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
