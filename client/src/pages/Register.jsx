import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Card from "../components/Card";
import Button from "../components/Button";
import Input from "../components/Input";

import { register } from "../api/authApi";

export default function Register(){

    const navigate = useNavigate();

    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");


    const handleSubmit = async(e)=>{
        e.preventDefault();

        try{

            await register({
                name,
                email,
                password
            });

            toast.success("Account Created");

            navigate("/login");

        }
        catch(err){

            toast.error(
                err.response?.data?.message ||
                "Registration Failed"
            );

        }

    };


    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-100">

            <Card>

                <h1 className="text-3xl font-bold mb-6 text-center">
                    Create Account
                </h1>


                <form onSubmit={handleSubmit}>

                    <Input
                        label="Name"
                        value={name}
                        onChange={(e)=>setName(e.target.value)}
                    />


                    <Input
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                    />


                    <Input
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                    />


                    <Button type="submit">
                        Register
                    </Button>

                </form>

            </Card>

        </div>

    );
}