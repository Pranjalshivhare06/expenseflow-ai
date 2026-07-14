import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AddExpense from "../components/AddExpense";
import Layout from "../components/Layout";
import { getGroupExpenses } from "../api/expenseApi";
import { getGroupDetails } from "../api/groupApi";
import { getBalances } from "../api/balanceApi";
import BalanceSummary from "../components/BalanceSummary";
import SettlementSummary from "../components/SettlementSummary";
import ExpenseCard from "../components/ExpenseCard";
import CopyButton from "../components/CopyButton";
import socket from "../socket/socket";
export default function Group() {

    console.log("Group component rendering");
     const { groupId } = useParams();

    console.log("URL groupId:", groupId);
    // const { groupId } = useParams();

    const [expenses, setExpenses] = useState([]);

    const [group, setGroup] = useState(null);
    const [balances, setBalances] = useState([]);
    const [settlements, setSettlements] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        socket.on("connect", () => {
            console.log("✅ Socket Connected:", socket.id);
        });
        fetchGroup();
        fetchExpenses();
        fetchBalances();
        socket.emit("join-group", groupId);
        socket.on("expense-added", () => {
            fetchExpenses();
            fetchBalances();
        });
        socket.on("expense-deleted", () => {
            fetchExpenses(); 
            fetchBalances();
        });
        
        return () => {
            socket.off("expense-added");
            socket.off("expense-deleted");
        };
    }, [groupId]);

    const fetchExpenses = async () => {

        try {

            const response = await getGroupExpenses(groupId);

            setExpenses(response.data.expenses);

        } catch (err) {

            console.log(err);

        }

    };

    // const fetchGroup = async () => {

    //     try {

    //         const response = await getGroupDetails(groupId);
    //         console.log("Group Response:", response.data);
    //         setGroup(response.data.group);

    //     } catch (err) {

    //         console.log(err);

    //     }

    // };

    const fetchGroup = async () => {

        console.log("Fetching group:", groupId);

        try {

            const response = await getGroupDetails(groupId);

            console.log("Group Response:", response.data);

            setGroup(response.data.group);

        } catch(err) {

            console.log(err);

        }
    };

   const fetchBalances = async () => {

        try {

            const response = await getBalances(groupId);

            setBalances(response.data.balances);

            setSettlements(response.data.settlements);

        } catch (err) {

            console.log(err);

        }

    };


    return (

        <Layout>

            <div className="bg-white rounded-xl shadow p-6 mb-6">

                <h1 className="text-3xl font-bold">

                    {group?.name}

                </h1>

                <div className="flex justify-between items-center mt-3">

              <p>

                    Invite Code:

                    <span className="font-bold ml-2">

                        {group?.invite_code}

                    </span>

              </p>

        <CopyButton
            text={group?.invite_code}
        />

    </div>

                <p>group

                    Members:

                    {group?.memberCount}

                </p>

            </div>

            <AddExpense

                groupId={groupId}

                onExpenseAdded={fetchExpenses}

            />

            <h2 className="text-xl font-semibold mb-4">

                Expenses

            </h2>

            {

                expenses.length === 0 ?

                (

                    <p>No expenses yet.</p>

                )

                :

                (

                    expenses.map(expense=>(

                    <ExpenseCard

                    key={expense.id}

                    expense={expense}

                    onDelete={()=>{
                    fetchExpenses();
                    fetchBalances();
                    }}

                    />

                    ))

                )

            }

          <BalanceSummary
              groupId={groupId}
          />
          <SettlementSummary
              settlements={settlements}
          />

        </Layout>

    );

}