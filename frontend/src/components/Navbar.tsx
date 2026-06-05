import { useEffect, useState } from "react";

import {
    CheckCircle, MenuIcon, Moon, Sun
} from "lucide-react";

import {
    useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import Sidebar from "./Sidebar";
import AddModal from "./AddModal";
import { getLists } from "../services/listServices";
import { Button } from "./ui/button";

type List = {
    id: number;
    title: string;
};

type NavbarProps = {
    darkMode: boolean;
    setDarkMode: React.Dispatch<
        React.SetStateAction<boolean>
    >;
};

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const [lists, setLists] = useState<List[]>([]);
    function handleLogout() {
        logout();
        navigate("/login");
    }
    useEffect(() => {
        if (user) {
            getLists()
                .then((data) => {
                    setLists(data);
                });
        }
    }, [user]);

    return (
        <>
            <nav className="sticky top-0 h-20 z-50 flex justify-between items-center px-4 bg-gray-100 dark:bg-[#1B1B1B]">
                <div className="flex items-center">
                    <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="border rounded-full w-12 h-12 mr-5">
                        <MenuIcon className="!w-6 !h-6" />
                    </Button>
                    <div className="flex items-center">
                        <CheckCircle className="text-blue-500 w-20 h-10" />
                        <h1 className="font-bold text-black dark:text-white text-xl w-24 h-14 justify-center items-center flex">
                            Task App
                        </h1>
                    </div>
                </div>
                <div>
                    <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)} className="mr-5">
                        {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    </Button>
                    <Button
                        onClick={
                            handleLogout
                        }
                        className="bg-red-500 hover:bg-red-400 text-white p-5 rounded-lg w-15 h-11 transition"
                    >
                        Logout
                    </Button>
                </div>
            </nav>
            {sidebarOpen && <Sidebar open={sidebarOpen} onCreate={() => setCreateModalOpen(true)}/>}
            {createModalOpen && (
                <AddModal setCreateModalOpen={setCreateModalOpen} lists={lists} />
            )}
        </>
    );
}