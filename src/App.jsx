// src/App.jsx
import { HashRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Provider } from 'react-redux';
import { store } from './store';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import AppRoutes from './routes/AppRoutes';

// Import Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Provider store={store}>
      <HashRouter>
        <div className="d-flex flex-column min-vh-100 bg-dark">
          {/* Navbar is fixed-top, so we add padding-top to main */}
          <Navbar />
          
          {/* Add pt-5 mt-5 to push content down below fixed navbar */}
          <main className="flex-grow-1 container py-4 mt-5 pt-5">
            <AppRoutes />
          </main>
          
          <Footer />
          
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#111827',
                color: '#67E6FF',
                border: '1px solid rgba(103, 230, 255, 0.2)',
              },
            }}
          />
        </div>
      </HashRouter>
    </Provider>
  );
}

export default App;