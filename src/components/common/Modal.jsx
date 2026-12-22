
import { X } from 'lucide-react';

function Modal({ isOpen, onClose, title, children }) {

    if (!isOpen) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 text-[#142C45] hover:text-[#F28C28]"
                >
                    <X size={22} />
                </button>

                <h2 className="mb-5 text-xl font-bold text-[#142C45]">
                    {title}
                </h2>

                {children}
            </div>
        </div>
    );
}

export default Modal;
