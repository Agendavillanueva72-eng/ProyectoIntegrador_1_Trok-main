import React, { useState, useEffect } from 'react';
import { Box, Button, IconButton, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import CreateCategoryModal from './CreateCategoryModal';
import { createCategoria, getCategorias, deleteCategoria } from './services/categorias.services';
import { useAlert } from '../../shared/Alerts/AlertContext';
import { RefreshCcw } from 'lucide-react';

const CategoryManager = ({ onRefresh, products = [], onFilterChange }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const { showAlert } = useAlert();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const loadCategories = async () => {
    const data = await getCategorias();
    setCategories(data);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleCreate = async (name) => {
    await createCategoria(name);
    await loadCategories();
    await onRefresh(); // Refresh products and category accordion
    if (onFilterChange) onFilterChange(''); // limpiar filtro tras crear
  };

  const performDelete = async () => {
    if (!selectedCategoryId) return;
    await deleteCategoria(selectedCategoryId);
    setConfirmVisible(false);
    setSelectedCategoryId('');
    await loadCategories();
    await onRefresh(); // Refresh related views and accordion
    showAlert('success', 'Categoría eliminada correctamente.');
    if (onFilterChange) onFilterChange(''); // limpiar filtro tras eliminar
  };

  const handleDelete = () => {
    if (!selectedCategoryId) return;
    const category = categories.find(c => c.id === selectedCategoryId);
    const hasProducts = products.some(p => p.categoria === category?.nombre);
    if (hasProducts) {
      showAlert('warning', 'No se puede eliminar la categoría, tiene productos asociados.');
      return;
    }
    setConfirmVisible(true);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await loadCategories();
      await onRefresh();
      showAlert('info', 'Lista actualizada.');
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 2, mb: 3 }}>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setModalOpen(true)}>
          Crear Categoría
        </Button>
        <FormControl size="small" sx={{ minWidth: 220 }}>
          <InputLabel id="select-categoria-label">Selecciona categoría</InputLabel>
          <Select
            labelId="select-categoria-label"
            id="select-categoria"
            value={selectedCategoryId}
            label="Selecciona categoría"
            onChange={(e) => {
              const id = e.target.value;
              setSelectedCategoryId(id);
              if (id === '') {
                if (onFilterChange) onFilterChange('');
              } else {
                const found = categories.find(c => c.id === id);
                if (onFilterChange) onFilterChange(found?.nombre || '');
              }
            }}
          >
            <MenuItem value="">Todas</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat.id} value={cat.id}>{cat.nombre}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button
          variant="outlined"
          color="error"
          startIcon={<DeleteIcon />}
          onClick={handleDelete}
          disabled={!selectedCategoryId}
        >
          Eliminar
        </Button>
        <div
          onClick={handleRefresh}
          className="p-2 border rounded-xl border-blue-700 cursor-pointer"
        >
          <RefreshCcw
            className={`transition-transform duration-300 ${
              isRefreshing ? 'animate-spin text-blue-700' : 'hover:rotate-180'
            }`}
            size={24}
          />
        </div>
      </Box>
      {confirmVisible && (
        <div className="flex items-center justify-between gap-4 p-3 mt-2 rounded-lg border border-red-200 bg-red-50">
          <span className="text-sm md:text-base text-red-800">
            ¿Desea eliminar la categoría "{categories.find(c => c.id === selectedCategoryId)?.nombre || ''}"?
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmVisible(false)}
              className="px-3 py-1.5 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={performDelete}
              className="px-3 py-1.5 rounded-md bg-red-600 text-white hover:bg-red-700"
            >
              Eliminar
            </button>
          </div>
        </div>
      )}
      <CreateCategoryModal
        open={modalOpen}
        handleClose={() => setModalOpen(false)}
        handleCreate={handleCreate}
      />
    </>
  );
};

export default CategoryManager;
