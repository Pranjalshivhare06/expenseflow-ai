import { Copy } from "lucide-react";
import { toast } from "react-hot-toast";

export default function CopyButton({ text }) {

    const handleCopy = async () => {

        await navigator.clipboard.writeText(text);

        toast.success("Invite code copied!");

    };

    return (

        <button
            onClick={handleCopy}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg"
        >
            <Copy size={16} />
            Copy
        </button>

    );

}