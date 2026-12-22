
function Input({
    label,
    type = 'text',
    placeholder = '',
    value,
    onChange,
    error,
    name,
    required = false,
    className = '',
}) {
    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={name}
                    className="mb-2 block text-sm font-semibold text-[#142C45]"
                >
                    {label}
                </label>
            )}

            <input
                id={name}
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                className={`w-full rounded-lg border px-4 py-3 text-sm text-[#142C45] outline-none transition placeholder:text-gray-400 focus:border-[#F28C28] focus:ring-2 focus:ring-[#F28C28]/20 ${
                    error ? 'border-red-500' : 'border-gray-300'
                } ${className}`}
            />

            {error && (
                <p className="mt-1 text-xs text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}

export default Input;
