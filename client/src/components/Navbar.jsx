import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {

    const navigate = useNavigate();

    const location = useLocation();

    const { logout, user } = useAuth();

    return (

        <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">

            <div className="max-w-7xl mx-auto px-8 h-16 flex justify-between items-center">

                <div
                    onClick={() => navigate("/dashboard")}
                    className="cursor-pointer flex items-center gap-3"
                >

                    <div className="text-3xl">

                        💸

                    </div>

                    <div>

                        <h1 className="font-bold text-xl text-blue-600">

                            ExpenseFlow AI

                        </h1>

                        <p className="text-xs text-gray-500">

                            Smart Expense Sharing

                        </p>

                    </div>

                </div>

                {

                    user &&

                    <div className="flex items-center gap-8">

                        <button
                            onClick={() => navigate("/dashboard")}
                            className={`font-medium ${
                                location.pathname === "/dashboard"
                                    ? "text-blue-600"
                                    : "text-gray-600 hover:text-blue-600"
                            }`}
                        >

                            Dashboard

                        </button>

                        <div className="text-right">

                            <p className="text-xs text-gray-500">

                                Logged in

                            </p>

                            <p className="font-semibold">

                                {user.name || user.email}

                            </p>

                        </div>

                        <button

                            onClick={() => {

                                logout();

                                navigate("/login");

                            }}

                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"

                        >

                            Logout

                        </button>

                    </div>

                }

            </div>

        </header>

    );

}