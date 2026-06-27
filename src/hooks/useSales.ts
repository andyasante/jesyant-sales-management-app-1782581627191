import { useState, useEffect } from 'react';

const SALES_STORAGE_KEY = 'salesData';

export const useSales = () => {
  const [sales, setSales] = useState(() => {
    const storedSales = localStorage.getItem(SALES_STORAGE_KEY);
    return storedSales ? JSON.parse(storedSales) : [];
  });

  useEffect(() => {
    localStorage.setItem(SALES_STORAGE_KEY, JSON.stringify(sales));
  }, [sales]);

  const addSale = (sale: { id: string; product: string; quantity: number; price: number }) => {
    setSales((prevSales) => [...prevSales, sale]);
  };

  const removeSale = (saleId: string) => {
    setSales((prevSales) => prevSales.filter((sale) => sale.id !== saleId));
  };

  const editSale = (updatedSale: { id: string; product: string; quantity: number; price: number }) => {
    setSales((prevSales) =>
      prevSales.map((sale) => (sale.id === updatedSale.id ? updatedSale : sale))
    );
  };

  return { sales, addSale, removeSale, editSale };
};