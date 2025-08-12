import React, { useState, useMemo } from 'react';
import type { NextPage } from 'next';
import { useRouter } from 'next/router';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
  Snackbar,
  SelectChangeEvent,
} from '@mui/material';
import MainLayout from '../../components/layout/MainLayout';
import { useCart } from '../../contexts/CartContext';
import styled from 'styled-components';
import { useLanguage } from '../../contexts/LanguageContext';
import Image from 'next/image';

const FilterSection = styled.div`
  padding: 1rem 0;
  margin-bottom: 2rem;
`;

const ProductCard = styled(Card)`
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 16px rgba(0,0,0,0.1);
  }
`;

const ProductImage = styled.div`
  height: 250px;
  position: relative;
  overflow: hidden;
  border-radius: 8px 8px 0 0;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 2px;
`;

const ProductContent = styled(CardContent)`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 16px;
  background-color: #fff;
`;

const CategoryBadge = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  background-color: rgba(255, 255, 255, 0.9);
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.875rem;
  color: ${props => props.theme.palette?.primary?.main || '#2196f3'};
  font-weight: 500;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  z-index: 1;
`;

// Mock data for demonstration
const mockProducts = [
  {
    id: 1,
    name: 'premium-dog-food',
    price: 450,
    category: 'food',
    image: '/test.jpg',
  },
  {
    id: 2,
    name: 'cat-toy',
    price: 120,
    category: 'toys',
    image: '/test.jpg',
  },
  {
    id: 3,
    name: 'dog-shampoo',
    price: 180,
    category: 'care',
    image: '/test.jpg',
  },
  {
    id: 4,
    name: 'cat-bed',
    price: 650,
    category: 'accessories',
    image: '/test.jpg',
  },
  {
    id: 5,
    name: 'dog-vitamins',
    price: 220,
    category: 'food',
    image: '/test.jpg',
  },
  {
    id: 6,
    name: 'cat-scratcher',
    price: 480,
    category: 'accessories',
    image: '/test.jpg',
  },
  {
    id: 7,
    name: 'dog-ball',
    price: 85,
    category: 'toys',
    image: '/test.jpg',
  },
  {
    id: 8,
    name: 'cat-brush',
    price: 160,
    category: 'care',
    image: '/test.jpg',
  },
  {
    id: 9,
    name: 'cat-food',
    price: 380,
    category: 'food',
    image: '/test.jpg',
  },
  {
    id: 10,
    name: 'dog-leash',
    price: 420,
    category: 'accessories',
    image: '/test.jpg',
  },
  {
    id: 11,
    name: 'cat-wand',
    price: 95,
    category: 'toys',
    image: '/test.jpg',
  },
  {
    id: 12,
    name: 'dog-brush',
    price: 175,
    category: 'care',
    image: '/test.jpg',
  },
];

const categories = ['Все категории', 'Корм', 'Игрушки', 'Аксессуары', 'Уход'];

const Catalog: NextPage = () => {
  const router = useRouter();
  const { t } = useLanguage();
  const [sortBy, setSortBy] = useState('');
  const [category, setCategory] = useState(router.query.category as string || '');
  const [page, setPage] = useState(1);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const { addItem } = useCart();

  const handleSortChange = (event: SelectChangeEvent) => {
    setSortBy(event.target.value);
  };

  const handleCategoryChange = (event: SelectChangeEvent) => {
    setCategory(event.target.value);
    // Обновляем URL при смене категории
    router.push({
      pathname: '/catalog',
      query: { ...(event.target.value ? { category: event.target.value } : {}) }
    }, undefined, { shallow: true });
  };

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const handleAddToCart = (product: typeof mockProducts[0]) => {
    addItem(product);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  // Фильтрация и сортировка продуктов
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...mockProducts];

    // Фильтрация по категории
    if (category && category !== 'Все категории') {
      result = result.filter(product => product.category === category);
    }

    // Сортировка
    switch (sortBy) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [category, sortBy]);

  return (
    <MainLayout title={`Pet Supplies Shop - ${t('catalog')}`}>
      <Container>
        <Typography variant="h4" component="h1" gutterBottom>
          {t('catalog')}
        </Typography>

        <FilterSection>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>{t('sortBy')}</InputLabel>
                <Select
                  value={sortBy}
                  onChange={handleSortChange}
                  label={t('sortBy')}
                >
                  <MenuItem value="">{t('default', 'sort')}</MenuItem>
                  <MenuItem value="price_asc">{t('priceAsc', 'sort')}</MenuItem>
                  <MenuItem value="price_desc">{t('priceDesc', 'sort')}</MenuItem>
                  <MenuItem value="name">{t('name', 'sort')}</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>{t('category')}</InputLabel>
                <Select
                  value={category}
                  onChange={handleCategoryChange}
                  label={t('category')}
                >
                  <MenuItem value="">{t('allCategories')}</MenuItem>
                  <MenuItem value="food">{t('food', 'categories')}</MenuItem>
                  <MenuItem value="toys">{t('toys', 'categories')}</MenuItem>
                  <MenuItem value="accessories">{t('accessories', 'categories')}</MenuItem>
                  <MenuItem value="care">{t('care', 'categories')}</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </FilterSection>

        <Grid container spacing={4}>
          {filteredAndSortedProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <ProductCard>
                <CategoryBadge>
                  {t(product.category, 'categories')}
                </CategoryBadge>
                <ProductImage>
                  (ТЕСТ)
                </ProductImage>
                <ProductContent>
                  <Box>
                    <Typography gutterBottom variant="h6" component="h2">
                      {t(product.name, 'products')}
                    </Typography>
                    <Typography variant="h5" color="primary" sx={{ mt: 2, mb: 1 }}>
                      {product.price} {t('currency')}
                    </Typography>
                  </Box>
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={() => handleAddToCart(product)}
                    sx={{
                      mt: 2,
                      textTransform: 'none',
                      borderRadius: '8px',
                      padding: '10px',
                      fontWeight: 600,
                    }}
                  >
                    {t('addToCart')}
                  </Button>
                </ProductContent>
              </ProductCard>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={10}
            page={page}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>

        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={handleCloseSnackbar}
          message={t('productAdded')}
        />
      </Container>
    </MainLayout>
  );
};

export default Catalog; 