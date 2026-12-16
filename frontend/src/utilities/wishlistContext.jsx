import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toggleWishlist as toggleWishlistAction } from '../store/wishlistSlice';

export function WishlistProvider({ children }) {
  return children;
}

export function useWishlist() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlistIds = useSelector((state) => state.wishlist.ids);
  const user = useSelector((state) => state.auth.user);

  const toggleWishlist = (propertyId) => {
    if (!user) {
      navigate('/login');
      return;
    }
    dispatch(toggleWishlistAction(propertyId));
  };

  const isWishlisted = (propertyId) => wishlistIds.includes(propertyId);

  return {
    wishlistIds,
    wishlistCount: wishlistIds.length,
    toggleWishlist,
    isWishlisted,
  };
}
