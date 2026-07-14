export default function Button({
    children,
    type = "button",
    onClick,
    className = "",
}) {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition ${className}`}
        >
            {children}
        </button>
    );
}