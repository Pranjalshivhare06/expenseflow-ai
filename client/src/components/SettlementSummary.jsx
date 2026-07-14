import { ArrowDown } from "lucide-react";

export default function SettlementSummary({ settlements }) {

    if (!settlements || settlements.length === 0) {

        return (
            <div className="bg-white rounded-xl shadow-md p-6 mt-6">

                <h2 className="text-2xl font-semibold mb-4">
                    Settlement Suggestions
                </h2>

                <p className="text-green-600 font-medium">
                    🎉 Everyone is settled up!
                </p>

            </div>
        );

    }

    return (

        <div className="bg-white rounded-xl shadow-md p-6 mt-6">

            <h2 className="text-2xl font-semibold mb-6">
                Settlement Suggestions
            </h2>

            <div className="space-y-6">

                {settlements.map((settlement, index) => (

                    <div
                        key={index}
                        className="border rounded-xl p-5 bg-gray-50"
                    >

                        <div className="text-center">

                            <p className="text-lg font-semibold text-red-600">

                                {settlement.from}

                            </p>

                            <ArrowDown
                                className="mx-auto my-3"
                                size={28}
                            />

                            <p className="text-xl font-bold">

                                ₹{settlement.amount}

                            </p>

                            <ArrowDown
                                className="mx-auto my-3"
                                size={28}
                            />

                            <p className="text-lg font-semibold text-green-600">

                                {settlement.to}

                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}