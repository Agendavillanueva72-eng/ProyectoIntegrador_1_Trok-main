import React, { useState, useEffect, useMemo } from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ProductList from './ProductList';
import { getCategorias } from './services/categorias.services';

const CategoryAccordion = ({ products, filterByCategory = '', refreshTick = 0 }) => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      const data = await getCategorias();
      setCategories(data);
    };
    fetchCategories();
  }, [refreshTick]);

  const visibleCategories = useMemo(() => {
    if (!filterByCategory) return categories;
    return categories.filter(c => c.nombre === filterByCategory);
  }, [categories, filterByCategory]);

  return (
    <div>
      {visibleCategories.map((category) => (
        <Accordion
          key={category.id}
          sx={{
            border: '1px solid #1e3a8a', // royal blue-ish
            borderRadius: 1,
            mb: 1.5,
            bgcolor: '#f8fafc', // very light slate
            '&:before': { display: 'none' },
            boxShadow: 'none',
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`panel-${category.id}-content`}
            id={`panel-${category.id}-header`}
            sx={{
              borderBottom: '1px solid #1e3a8a',
              bgcolor: '#eef2ff', // light indigo background for header
              '& .MuiTypography-root': { fontWeight: 600, color: '#1e3a8a' },
            }}
          >
            <Typography>{category.nombre}</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ bgcolor: '#ffffff' }}>
            <ProductList
              products={products.filter(p => p.categoria === category.nombre)}
            />
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
};

export default CategoryAccordion;
