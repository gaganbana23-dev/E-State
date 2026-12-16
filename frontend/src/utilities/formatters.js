/**
 * Format numeric price into Indian rupees for sales and rentals.
 */
export function formatPrice(amount, listingType = 'Buy') {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '\u20B90';
  const formatted = new Intl.NumberFormat('hi-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

  return listingType === 'Rent' ? `${formatted} / mo` : formatted;
}

/**
 * Format square footage with thousands separator.
 */
export function formatArea(sqft) {
  if (!sqft) return '—';
  return `${new Intl.NumberFormat('en-IN').format(sqft)} sq ft`;
}

/**
 * Check if a property matches interactive search filters.
 */
export function filterProperties(properties, filters) {
  const { location = '', listingType = 'All', propertyType = 'All', budget = 'All' } = filters;

  return properties.filter((property) => {
    const matchesLocation =
      !location.trim() ||
      property.location.toLowerCase().includes(location.trim().toLowerCase()) ||
      property.title.toLowerCase().includes(location.trim().toLowerCase()) ||
      property.neighborhood.toLowerCase().includes(location.trim().toLowerCase());

    const matchesListingType =
      listingType === 'All' || property.listingType.toLowerCase() === listingType.toLowerCase();

    const matchesPropertyType =
      propertyType === 'All' || property.propertyType.toLowerCase() === propertyType.toLowerCase();

    let matchesBudget = true;
    if (budget !== 'All') {
      const price = property.price;
      if (listingType === 'Rent') {
        if (budget === 'under-50k') matchesBudget = price < 50000;
        else if (budget === '50k-150k') matchesBudget = price >= 50000 && price <= 150000;
        else if (budget === '150k-plus') matchesBudget = price > 150000;
      } else {
        if (budget === 'under-1cr') matchesBudget = price < 10000000;
        else if (budget === '1cr-3cr') matchesBudget = price >= 10000000 && price <= 30000000;
        else if (budget === '3cr-5cr') matchesBudget = price > 30000000 && price <= 50000000;
        else if (budget === '5cr-plus') matchesBudget = price > 50000000;
      }
    }

    return matchesLocation && matchesListingType && matchesPropertyType && matchesBudget;
  });
}
