export default function Input({
    label,
    type = "text",
    value,
    onChange,
    placeholder,
}) {
    return (
        <div className="mb-4">
            <label className="block mb-2 font-medium">
                {label}
            </label>

            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
        </div>
    );
}