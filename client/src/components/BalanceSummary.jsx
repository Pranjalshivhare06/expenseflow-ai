import { useEffect, useState } from "react";

import { getBalances } from "../api/balanceApi";
import SettlementSummary from "./SettlementSummary";
// export default function BalanceSummary({ groupId }) {
//     const [refreshKey, setRefreshKey] = useState(0);
//     const [balances, setBalances] = useState([]);
//     const [settlements, setSettlements] = useState([]);
//     useEffect(() => {

//         fetchBalances();

//     }, [groupId, refreshKey]);

//     const fetchBalances = async () => {

//         try {

//             const response = await getBalances(groupId);

//             setBalances(response.data.balances);

//             setSettlements(response.data.settlements);

//         }

//         catch (err) {

//             console.log(err);

//         }

//     };

//     return (

//         <div className="bg-white rounded-xl shadow p-5 mt-8">

//             <h2 className="text-2xl font-semibold mb-4">

//                 Balances

//             </h2>

//             {

//                 balances.map(user => (

//                     <div
//                         key={user.userId}
//                         className="flex justify-between border-b py-3"
//                     >

//                         <span>

//                             {user.name}

//                         </span>

//                         <span
//                             className={
//                                 user.balance >= 0
//                                     ? "text-green-600 font-semibold"
//                                     : "text-red-600 font-semibold"
//                             }
//                         >

//                             ₹{user.balance}

//                         </span>

//                     </div>

//                 ))

//             }

//             <SettlementSummary
//                 settlements={settlements}
//             />

//         </div>

//     );

// }


export default function BalanceSummary({ balances = []}) {

    if (!balances.length) {
        return null;
    }

    return (
        <div className="bg-white rounded-xl shadow-md p-6 mt-6">

            <h2 className="text-2xl font-semibold mb-5">
                Balances
            </h2>

            {balances.map(user => (
                <div
                    key={user.userId}
                    className="flex justify-between py-3 border-b"
                >
                    <span>{user.name}</span>

                    <span
                        className={
                            user.balance >= 0
                                ? "text-green-600 font-semibold"
                                : "text-red-600 font-semibold"
                        }
                    >
                        ₹{user.balance.toFixed(2)}
                    </span>

                </div>
            ))}

        </div>
    );

}