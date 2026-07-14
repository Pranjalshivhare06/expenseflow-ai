import { useState } from "react";
import { toast } from "react-hot-toast";
import { joinGroup } from "../api/groupApi";

export default function JoinGroup({ onGroupJoined }) {

    const [inviteCode, setInviteCode] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!inviteCode.trim()) {
            return toast.error("Invite code is required");
        }

        try {

            await joinGroup({
                inviteCode
            });

            toast.success("Joined group successfully");

            setInviteCode("");

            onGroupJoined();

        } catch (err) {

            toast.error(
                err.response?.data?.message ||
                "Failed to join group"
            );

        }

    };

    return (

        <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl shadow p-5 mb-6"
        >

            <h2 className="text-xl font-semibold mb-4">

                Join Group

            </h2>

            <input
                type="text"
                placeholder="Invite Code"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
                className="border w-full p-2 rounded mb-4"
            />

            <button
                className="bg-green-600 text-white px-4 py-2 rounded w-full"
            >
                Join Group
            </button>

        </form>

    );

}