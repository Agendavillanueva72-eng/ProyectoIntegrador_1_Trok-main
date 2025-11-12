import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import CategoryManager from './CategoryManager';
import { useProductos } from '../Productos/hooks/useProducts';
import CategoryAccordion from './CategoryAccordion';

const CategoriasPage = () => {
  const { productos, isLoading, error, refetch } = useProductos();
  const [refreshTick, setRefreshTick] = useState(0);
  const [filterCategoryName, setFilterCategoryName] = useState('');

  const handleRefreshAll = async () => {
    await refetch();
    setRefreshTick((t) => t + 1);
  };

  if (isLoading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" fontWeight="bold">
        Categorías
      </Typography>
      <CategoryManager
        onRefresh={handleRefreshAll}
        products={productos}
        onFilterChange={setFilterCategoryName}
      />
      <CategoryAccordion
        products={productos}
        filterByCategory={filterCategoryName}
        refreshTick={refreshTick}
      />
    </Box>
  );
};

export default CategoriasPage;
