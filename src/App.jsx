import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
  Outlet,
  ScrollRestoration
} from 'react-router-dom';

// Layouts and Pages
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import MateriIndex from './pages/MateriIndex';
import MateriDetail from './pages/MateriDetail';

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="/materi" element={<MateriIndex />} />
        <Route path="/materi-tajwid" element={<MateriIndex />} />
        <Route path="/materi/:slug" element={<MateriDetail />} />
        {/* Add a 404 Not Found route later if needed */}
        <Route path="*" element={<Home />} />
      </Route>
    )
  );

  return <RouterProvider router={router} />;
}

const RootLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollRestoration />
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default App;
