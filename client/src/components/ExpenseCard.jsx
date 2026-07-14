import { Trash2 } from "lucide-react";
import { deleteExpense } from "../api/expenseApi";
import { toast } from "react-hot-toast";
import { useAuth } from "../hooks/useAuth";

export default function ExpenseCard({

expense,

onDelete

}){

const {user}=useAuth();

const handleDelete=async()=>{

const ok=window.confirm(

"Delete this expense?"

);

if(!ok)return;

try{

await deleteExpense(expense.id);

toast.success("Expense deleted");

onDelete();

}

catch(err){

toast.error(

err.response?.data?.message||

"Delete failed"

);

}

};

return(

<div className="bg-white rounded-xl shadow-md p-5 mb-4">

<div className="flex justify-between">

<div>

<h2 className="text-xl font-semibold">

{expense.title}

</h2>

<p className="text-gray-500">

{expense.paid_by}

</p>

</div>

<div>

<h2 className="font-bold">

₹{expense.amount}

</h2>

{

user.id===expense.paid_by_id &&(

<button

onClick={handleDelete}

className="text-red-500 mt-2"

>

<Trash2 size={18}/>

</button>

)

}

</div>

</div>

</div>

);

}