import { useState } from "react";
import toast from "react-hot-toast";
import { useEffect } from "react";
import { getGroupMembers } from "../api/groupApi";
import { createExpense } from "../api/expenseApi";

export default function AddExpense({ groupId, onExpenseAdded }) {

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [members, setMembers] = useState([]);
    const [participants, setParticipants] = useState([]);

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {

        try {

            const response = await getGroupMembers(groupId);

            setMembers(response.data.members);

            setParticipants(
                response.data.members.map(member => member.id)
            );

        } catch (err) {

            console.log(err);

        }

    };
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!title || !amount) {
            return toast.error("Please fill all fields");
        }

        if (participants.length === 0) {
            return toast.error("Select at least one participant");
        }

        try {

            await createExpense({

                groupId: Number(groupId),

                title,

                amount: Number(amount),

                participants

            });

            toast.success("Expense added");

            setTitle("");
            setAmount("");

            // Reset to all members selected after adding
            setParticipants(
                members.map(member => member.id)
            );

            onExpenseAdded();

        } catch (err) {

            toast.error(
                err.response?.data?.message ||
                "Failed to add expense"
            );

        }

    };

    return (

        <form
            onSubmit={handleSubmit}
            className="bg-white rounded-lg shadow p-5 mb-8"
        >

            <h2 className="text-xl font-semibold mb-4">

                Add Expense

            </h2>

            <input

                type="text"

                placeholder="Dinner"

                value={title}

                onChange={(e)=>setTitle(e.target.value)}

                className="w-full border rounded p-2 mb-3"

            />

            <input

                type="number"

                placeholder="Amount"

                value={amount}

                onChange={(e)=>setAmount(e.target.value)}

                className="w-full border rounded p-2 mb-4"

            />

            <h3 className="font-semibold mt-4 mb-2">

                Split Between

            </h3>

            {
                members.map(member => (

                    <label
                        key={member.id}
                        className="flex items-center gap-2 mb-2"
                    >

                        <input

                            type="checkbox"

                            checked={participants.includes(member.id)}

                            onChange={(e) => {

                                if (e.target.checked) {

                                    setParticipants([
                                        ...participants,
                                        member.id
                                    ]);

                                }

                                else {

                                    setParticipants(

                                        participants.filter(

                                            id => id !== member.id

                                        )

                                    );

                                }

                            }}

                        />

                        {member.name}

                    </label>

                ))
            }

            <button

                className="bg-green-600 text-white px-4 py-2 rounded"

            >

                Add Expense

            </button>

        </form>

    );

}