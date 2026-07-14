import { useEffect, useState } from "react";
import { getGroups } from "../api/groupApi";
import { useAuth } from "../hooks/useAuth";
import Layout from "../components/Layout";
import CreateGroup from "../components/CreateGroup";
import { useNavigate } from "react-router-dom";
import JoinGroup from "../components/JoinGroup";
export default function Dashboard() {

    const navigate = useNavigate();

    const { user } = useAuth();

    const [groups, setGroups] = useState([]);

    useEffect(() => {

        fetchGroups();

    }, []);

    const fetchGroups = async () => {

        try {

            const response = await getGroups();

            setGroups(response.data.groups);

        } catch (err) {

            console.log(err);

        }

    };

    const { logout } = useAuth();

    const handleLogout = () => {

        logout();

        navigate("/login");

    };

    return (
        <Layout>
            <h1 className="text-3xl font-bold mb-2">

                Welcome {user?.email}

            </h1>

            <CreateGroup
                onGroupCreated={fetchGroups}
            />

            <JoinGroup
                onGroupJoined={fetchGroups}
            />

            <h2 className="text-xl mb-8">

                Your Groups

            </h2>
            
            {

                groups.length === 0 ?

                (

                    <p>No Groups Yet</p>

                )

                :

                (

                    groups.map(group => (

                        <div
                            key={group.id}
                            onClick={() => navigate(`/group/${group.id}`)}
                            className="bg-white rounded-xl shadow-md p-5 mb-4 hover:shadow-xl hover:scale-[1.02] cursor-pointer transition"
                        >

                            <h2 className="text-xl font-semibold">
                                {group.name}
                            </h2>

                            <p className="text-gray-500 mt-2">
                                Invite Code:
                                <span className="font-bold">
                                    {" "}
                                    {group.invite_code}
                                </span>
                            </p>

                        </div>

                    ))

                )

            }

        </Layout>

        

            
       

    );

}