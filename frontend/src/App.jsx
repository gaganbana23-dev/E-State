import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { WishlistProvider } from './utilities/wishlistContext';
import ProtectedRoute from './components/ProtectedRoute';
import { fetchCurrentUser } from './store/authSlice';
import { fetchWishlist } from './store/wishlistSlice';
import { fetchBuyerInquiries, fetchOwnerInquiries } from './store/inquiriesSlice';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import PropertyListingPage from './pages/PropertyListingPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import WishlistPage from './pages/WishlistPage';
import ComparePage from './pages/ComparePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserDashboardPage from './pages/UserDashboardPage';
import OwnerDashboardPage from './pages/OwnerDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  const dispatch = useDispatch();
  const { user, initializing } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  useEffect(() => {
    if (initializing || !user) return;
    dispatch(fetchWishlist());
    if (user.role === 'owner') dispatch(fetchOwnerInquiries());
    if (user.role === 'user') dispatch(fetchBuyerInquiries());
  }, [dispatch, initializing, user?.id, user?.role]);

  return (
    <WishlistProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />

            <Route
              path="/buy"
              element={
                <PropertyListingPage
                  listingType="Buy"
                  eyebrow="Private Acquisitions"
                  title="Homes for Sale"
                  description="Explore verified architectural villas, skyline penthouses, and historic townhouses available for private acquisition."
                />
              }
            />
            <Route
              path="/rent"
              element={
                <PropertyListingPage
                  listingType="Rent"
                  eyebrow="Executive Leases"
                  title="Luxury Homes for Rent"
                  description="Curated turnkey residences, waterfront compounds, and alpine chalets available for seasonal or annual lease."
                />
              }
            />
            <Route
              path="/commercial"
              element={
                <PropertyListingPage
                  listingType="Commercial"
                  eyebrow="Commercial Portfolio"
                  title="Commercial & Trophy Assets"
                  description="Class-A family office floors, flagship retail pavilions, and architectural mixed-use investments."
                />
              }
            />

            <Route path="/property/:id" element={<PropertyDetailPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/wishlist" element={<WishlistPage />} />
            </Route>
            <Route path="/compare" element={<ComparePage />} />

            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route element={<ProtectedRoute roles={['user']} />}>
              <Route path="/dashboard/user" element={<UserDashboardPage />} />
            </Route>
            <Route element={<ProtectedRoute roles={['owner']} />}>
              <Route path="/dashboard/owner" element={<OwnerDashboardPage />} />
              <Route path="/list-property" element={<OwnerDashboardPage startWithForm />} />
            </Route>
            <Route element={<ProtectedRoute roles={['admin']} />}>
              <Route path="/dashboard/admin" element={<AdminDashboardPage />} />
            </Route>

            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </WishlistProvider>
  );
}
