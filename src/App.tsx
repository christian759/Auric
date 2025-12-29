import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Home from './Home';
import Dashboard from './Dashboard';
import Exchange from './Exchange';
import Wallet from './Wallet';
import About from './About';

function App() {
    const [isConnected, setIsConnected] = useState(false);

    const toggleConnection = () => {
        setIsConnected(!isConnected);
    };

    return (
        <Router>
            <div className="min-h-screen bg-auron-bg text-auron-text selection:bg-auron-primary/30">
                <Navbar isConnected={isConnected} onConnect={toggleConnection} />

                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/exchange" element={<Exchange />} />
                        <Route path="/wallet" element={<Wallet isConnected={isConnected} onConnect={toggleConnection} />} />
                        <Route path="/about" element={<About />} />
                    </Routes>
                </main>

                <Footer />
            </div>
        </Router>
    );
}

export default App;
