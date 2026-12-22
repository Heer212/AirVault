
function Button({
    children,
    onClick,
    variant = 'primary',
    type = 'button',
    disabled = false,
    className = '',
}) {
    const baseStyles =
        'inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50';

    const variants = {
        primary:
            'bg-[#142C45] text-white hover:bg-[#1E405F] focus:ring-[#142C45]',

        secondary:
            'border border-[#142C45] bg-white text-[#142C45] hover:bg-[#F1F5F9] focus:ring-[#142C45]',

        accent:
            'bg-[#F28C28] text-white hover:bg-[#DB7518] focus:ring-[#F28C28]',
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
        >
            {children}
        </button>
    );
}

export default Button;
