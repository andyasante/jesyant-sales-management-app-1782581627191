import React from 'react';
import { SalesList } from './components/SalesList';
import { SaleForm } from './components/SaleForm';
import { InventoryList } from './components/InventoryList';
import { useSales } from './hooks/useSales';
import { useInventory } from './hooks/useInventory';

export const App = () => {
  const { sales, addSale, editSale, removeSale } = useSales();
  const { inventory, addInventoryItem, editInventoryItem, removeItem } = useInventory();

  return (
    <div>
      <h1>Sales Management App</h1>
      <SaleForm 
        addSale={addSale} 
        editSale={editSale} 
      />
      <SalesList 
        sales={sales} 
        deleteSale={removeSale} 
      />
      <InventoryList 
        inventory={inventory} 
        addInventoryItem={addInventoryItem} 
        editInventoryItem={editInventoryItem} 
        deleteInventoryItem={removeItem} 
      />
    </div>
  );
};