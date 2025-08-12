import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Snackbar,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import MainLayout from '../../components/layout/MainLayout';
import { useLanguage } from '../../contexts/LanguageContext';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
}

// Mock data
const initialProducts: Product[] = [
  { id: 1, name: 'Корм для собак Premium', price: 450, category: 'Корм', stock: 50 },
  { id: 2, name: 'Игрушка для кошек', price: 120, category: 'Игрушки', stock: 30 },
  { id: 3, name: 'Шампунь для собак', price: 180, category: 'Уход', stock: 25 },
];

const AdminPanel = () => {
  const { t } = useLanguage();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const handleEdit = (product: Product) => {
    setCurrentProduct(product);
    setDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setProducts(products.filter(product => product.id !== id));
    setSnackbarMessage(t('productDeleted'));
    setSnackbarOpen(true);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setCurrentProduct(null);
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (currentProduct) {
      if (currentProduct.id) {
        // Update existing product
        setProducts(products.map(p => 
          p.id === currentProduct.id ? currentProduct : p
        ));
        setSnackbarMessage(t('productUpdated'));
      } else {
        // Add new product
        const newProduct = {
          ...currentProduct,
          id: Math.max(...products.map(p => p.id)) + 1
        };
        setProducts([...products, newProduct]);
        setSnackbarMessage(t('productAdded'));
      }
      setSnackbarOpen(true);
      handleDialogClose();
    }
  };

  const handleAdd = () => {
    setCurrentProduct({
      id: 0,
      name: '',
      price: 0,
      category: '',
      stock: 0
    });
    setDialogOpen(true);
  };

  return (
    <MainLayout title={`${t('petSupplies')} - ${t('adminPanel')}`}>
      <Container>
        <Box sx={{ my: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            {t('manageProducts')}
          </Typography>
          
          <Button
            variant="contained"
            color="primary"
            onClick={handleAdd}
            sx={{ mb: 3 }}
          >
            {t('addProduct')}
          </Button>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>{t('name')}</TableCell>
                  <TableCell>{t('category')}</TableCell>
                  <TableCell align="right">{t('price')}</TableCell>
                  <TableCell align="right">{t('inStock')}</TableCell>
                  <TableCell align="right">{t('actions')}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>{product.id}</TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell align="right">{product.price} {t('currency')}</TableCell>
                    <TableCell align="right">{product.stock}</TableCell>
                    <TableCell align="right">
                      <IconButton
                        color="primary"
                        onClick={() => handleEdit(product)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(product.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        <Dialog open={dialogOpen} onClose={handleDialogClose}>
          <form onSubmit={handleSave}>
            <DialogTitle>
              {currentProduct?.id ? t('editProduct') : t('addProduct')}
            </DialogTitle>
            <DialogContent>
              <TextField
                autoFocus
                margin="dense"
                label={t('name')}
                fullWidth
                value={currentProduct?.name || ''}
                onChange={(e) => setCurrentProduct(curr => curr ? {
                  ...curr,
                  name: e.target.value
                } : null)}
              />
              <TextField
                margin="dense"
                label={t('category')}
                fullWidth
                value={currentProduct?.category || ''}
                onChange={(e) => setCurrentProduct(curr => curr ? {
                  ...curr,
                  category: e.target.value
                } : null)}
              />
              <TextField
                margin="dense"
                label={t('price')}
                type="number"
                fullWidth
                value={currentProduct?.price || ''}
                onChange={(e) => setCurrentProduct(curr => curr ? {
                  ...curr,
                  price: Number(e.target.value)
                } : null)}
              />
              <TextField
                margin="dense"
                label={t('quantity')}
                type="number"
                fullWidth
                value={currentProduct?.stock || ''}
                onChange={(e) => setCurrentProduct(curr => curr ? {
                  ...curr,
                  stock: Number(e.target.value)
                } : null)}
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={handleDialogClose}>{t('cancel')}</Button>
              <Button type="submit" variant="contained">
                {t('save')}
              </Button>
            </DialogActions>
          </form>
        </Dialog>

        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={() => setSnackbarOpen(false)}
          message={snackbarMessage}
        />
      </Container>
    </MainLayout>
  );
};

export default AdminPanel; 