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
        <header className="bg-white py-6 shadow-md overflow-x-hidden">
            <nav className="flex justify-between items-center w-full mx-0 px-4 md:px-4">
                <div className="cursor-pointer">
                    <NavLink>
                        <img src={logo} alt="logo" className="w-[100px]" />
                    </NavLink>
                </div>

                <div className={`nav-links duration-500 md:static absolute md:min-h-fit min-h-[60vh] left-0 ${menuOpen ? "top-[10%] min-h-[30vh]" : "top-[-100%]"} md:w-auto w-full flex items-center px-5`}>

                    <ul className="flex md:flex-row flex-col md:items-center md:gap-[4vw] gap-6">
                        <li>
                            <NavLink to="/" className="">
                                Home
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="">
                                About
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="">
                                Contact
                            </NavLink>
                        </li>
                    </ul>
                </div>

                <div
                    className={`nav-links duration-500 md:static absolute md:min-h-fit min-h-[60vh] left-0 ${menuOpen ? "top-[20%]" : "top-[-100%]"
                        } md:w-auto w-40 flex items-center px-4`}
                >
                    <ul className="flex md:flex-row flex-col md:items-center md:gap-[2vw] gap-8">
                        <li>
                            <NavLink to="" >
                                <div className="flex gap-1 pt">
                                    <img src={uk} alt="en" className="pt-1 w-[20px] h-[20px]"/>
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
