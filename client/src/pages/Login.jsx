import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { login as loginApi } from "../api/authApi";
import { useAuth } from "../hooks/useAuth";

import Card from "../components/Card";
import Button from "../components/Button";
import Input from "../components/Input"
import {Link} from "react-router-dom";
export default function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        console.log("Login button clicked");
        e.preventDefault();

        try {

            const response = await loginApi({
                email,
                password,
            });
            console.log(response);
            login(response.data.token);

            toast.success("Login Successful");

            navigate("/dashboard");

        } catch (err) {
            console.log(err);
            toast.error(
                err.response?.data?.message || "Login Failed"
            );

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-100">

            <Card>

                <h1 className="text-3xl font-bold mb-6 text-center">
                    ExpenseFlow AI
                </h1>

                <form onSubmit={handleSubmit}>

                    <Input
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                    />

                    <Input
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                    />

                    <Button type="submit">

                        Login

                    </Button>
                    <p className="text-center mt-4 text-sm text-gray-600">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="text-blue-600 font-semibold hover:underline"
                        >
                            Create Account
                        </Link>
                    </p>
                </form>

            </Card>

        </div>

    );

}