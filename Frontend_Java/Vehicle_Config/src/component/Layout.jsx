import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';
import './Layout.css'; // External CSS

// Layout Component → Common page wrapper with Header, Sidebar, Main Content, and Footer
const Layout = ({ children }) => (
  <div className="layout-container">
    <Header />
    <div className="layout-body">
      <Sidebar />
      <main className="layout-main">
        {children}
      </main>
    </div>
    <Footer />
  </div>
);

export default Layout;
