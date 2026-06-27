import React from 'react';
import { useSales } from '../hooks/useSales';

export const SalesList = () => {
  const { sales } = useSales();

  return (
    <div>
      <h2>Sales List</h2>
      <ul>
        {sales.map((sale) => (
          <li key={sale.id}>
            {sale.productName} - {sale.quantity} sold on {sale.date}
          </li>
        ))}
      </ul>
    </div>
  );
};