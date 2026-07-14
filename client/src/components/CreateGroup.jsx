import { useState } from "react";
import toast from "react-hot-toast";

import { createGroup } from "../api/groupApi";

export default function CreateGroup({ onGroupCreated }) {

    const [groupName, setGroupName] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!groupName.trim()) {
            return toast.error("Group name is required");
        }

        try {

            setLoading(true);

            await createGroup({
                name: groupName
            });

            toast.success("Group created successfully");

            setGroupName("");

            onGroupCreated();

        } catch (err) {

            toast.error(
                err.response?.data?.message || "Failed to create group"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <form
            onSubmit={handleSubmit}
            className="bg-white shadow rounded-lg p-5 mb-8"
        >

            <h2 className="text-xl font-semibold mb-4">
                Create New Group
            </h2>

            <input
                type="text"
                placeholder="Trip to Goa"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 mb-4"
            />

            <button
                type="submit"
                disabled={loading}
                className="bg-green-600 text-white px-5 py-2 rounded"
            >
                {loading ? "Creating..." : "Create Group"}
            </button>

        </form>

    );

}