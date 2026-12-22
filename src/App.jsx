
import Header from "./components/common/Header"
import Footer from "./components/common/Footer"
import Button from "./components/common/Button"
import Input from "./components/common/Input"
import Modal from "./components/common/Modal"

import { useState } from "react"

function App() {
    const [email, setEmail] = useState('');
    const [isModalOpen,setIsModalOpen] =useState(false);
    return (
        <>
            <Header />

            <div className="min-h-screen flex flex-col items-center justify-center bg-[#F5F7FA] px-4">
                <h1 className="text-5xl font-bold text-[#142C45]">
                    Air<span className="text-[#F28C28]">Vault</span>
                </h1>

                <p className="mt-4 text-gray-600 text-lg">
                    Your Trusted HVAC Parts Supplier
                </p>

                <Button variant="primary" onClick={()=> setIsModalOpen(true)}>
                    Explore Products
                </Button>

                <div className="mt-6 w-full max-w-md">
                    <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <p className="mt-3 text-sm text-[#263F59]">
                        Entered email: {email}
                    </p>
                </div>
                <Modal
                  isOpen={isModalOpen}
                  onClose={() => setIsModalOpen(false)}
                  title="Welcome to AirVault"
                >
                  <p className="text-[#263F59]">
                      Explore our range of HVAC and refrigeration spare parts.
                  </p>

                  <div className="mt-6 flex justify-end">
                      <Button
                          variant="accent"
                          onClick={() => setIsModalOpen(false)}
                      >
                          Got it
                      </Button>
                  </div>
              </Modal>
            </div>

            

            <Footer />
        </>
    )
}

export default App
