import React from 'react';
import { useRouter } from 'next/router';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Breadcrumbs,
  Link as MuiLink,
  Paper,
  Tabs,
  Tab,
  Rating,
} from '@mui/material';
import Link from 'next/link';
import MainLayout from '../../components/layout/MainLayout';
import { useCart } from '../../contexts/CartContext';
import styled from 'styled-components';

const ProductImage = styled.img`
  width: 100%;
  height: auto;
  border-radius: 8px;
`;

const ProductInfo = styled(Paper)`
  padding: 2rem;
  height: 100%;
`;

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`product-tabpanel-${index}`}
      aria-labelledby={`product-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

// Mock product data
const mockProduct = {
  id: 1,
  name: 'Premium корм для собак',
  price: 1200,
  rating: 4.5,
  reviewCount: 128,
  description: 'Высококачественный корм для собак всех пород. Содержит все необходимые витамины и минералы для здорового роста и развития вашего питомца.',
  specifications: {
    weight: '10 кг',
    type: 'Сухой корм',
    age: 'Для взрослых собак',
    ingredients: 'Мясо курицы, рис, овощи, витамины A, D3, E',
  },
  image: 'https://via.placeholder.com/600x400?text=Product+1',
  images: [
    'https://via.placeholder.com/600x400?text=Product+1',
    'https://via.placeholder.com/600x400?text=Product+2',
    'https://via.placeholder.com/600x400?text=Product+3',
  ],
};

const ProductPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [tabValue, setTabValue] = React.useState(0);
  const { addItem } = useCart();

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleAddToCart = () => {
    addItem(mockProduct);
  };

  return (
    <MainLayout title={`Pet Supplies Shop - ${mockProduct.name}`}>
      <Container>
        <Box sx={{ my: 2 }}>
          <Breadcrumbs aria-label="breadcrumb">
            <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>
              Главная
            </Link>
            <Link href="/catalog" style={{ color: 'inherit', textDecoration: 'none' }}>
              Каталог
            </Link>
            <Typography color="text.primary">{mockProduct.name}</Typography>
          </Breadcrumbs>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <ProductImage
              src={mockProduct.images[0]}
              alt={mockProduct.name}
            />
            <Grid container spacing={1} sx={{ mt: 2 }}>
              {mockProduct.images.slice(1).map((image, index) => (
                <Grid item xs={6} key={index}>
                  <ProductImage
                    src={image}
                    alt={`${mockProduct.name} ${index + 2}`}
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>

          <Grid item xs={12} md={6}>
            <ProductInfo elevation={0}>
              <Typography variant="h4" component="h1" gutterBottom>
                {mockProduct.name}
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Rating value={mockProduct.rating} precision={0.5} readOnly />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  ({mockProduct.reviewCount} отзывов)
                </Typography>
              </Box>

              <Typography variant="h4" color="primary" gutterBottom>
                {mockProduct.price} ₽
              </Typography>

              <Button
                variant="contained"
                color="primary"
                size="large"
                fullWidth
                onClick={handleAddToCart}
                sx={{ mt: 2 }}
              >
                Добавить в корзину
              </Button>

              <Box sx={{ mt: 4 }}>
                <Typography variant="body1" paragraph>
                  {mockProduct.description}
                </Typography>
              </Box>
            </ProductInfo>
          </Grid>
        </Grid>

        <Box sx={{ width: '100%', mt: 4 }}>
          <Paper elevation={0}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              indicatorColor="primary"
              textColor="primary"
              centered
            >
              <Tab label="Характеристики" />
              <Tab label="Описание" />
              <Tab label="Отзывы" />
            </Tabs>

            <TabPanel value={tabValue} index={0}>
              <Grid container spacing={2}>
                {Object.entries(mockProduct.specifications).map(([key, value]) => (
                  <Grid item xs={12} sm={6} key={key}>
                    <Typography component="dt" variant="subtitle2" color="text.secondary">
                      {key}
                    </Typography>
                    <Typography component="dd" variant="body1">
                      {value}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </TabPanel>

            <TabPanel value={tabValue} index={1}>
              <Typography variant="body1">
                {mockProduct.description}
              </Typography>
            </TabPanel>

            <TabPanel value={tabValue} index={2}>
              <Typography variant="body1">
                Отзывы покупателей будут добавлены позже
              </Typography>
            </TabPanel>
          </Paper>
        </Box>
      </Container>
    </MainLayout>
  );
};

export default ProductPage; 