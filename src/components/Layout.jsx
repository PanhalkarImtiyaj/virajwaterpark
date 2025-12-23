import Navbar from './Navbar';
import Footer from './Footer';
import TopBar from './TopBar';

const Layout = ({ children }) => {
    return (
        <div className="layout">
            <TopBar />
            <Navbar />
            <main className="main-content">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
