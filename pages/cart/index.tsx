import React from 'react';
import type { NextPage } from 'next';
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  Button,
  IconButton,
  TextField,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import MainLayout from '../../components/layout/MainLayout';
import { useCart } from '../../contexts/CartContext';
import styled from 'styled-components';
import { useLanguage } from '../../contexts/LanguageContext';

const CartItem = styled(ListItem)`
  margin-bottom: 1rem;
  border: 1px solid #eee;
  border-radius: 4px;
`;

const OrderSummary = styled(Card)`
  position: sticky;
  top: 24px;
`;

const Cart: NextPage = () => {
  const { items, removeItem, updateQuantity, total } = useCart();
  const { t } = useLanguage();
  const shipping = 300;
  const subtotal = total;
  const finalTotal = total + shipping;

  const handleQuantityChange = (id: number, change: number) => {
    const item = items.find((i) => i.id === id);
    if (item) {
      updateQuantity(id, item.quantity + change);
    }
  };

  return (
    <MainLayout title={`${t('petSupplies')} - ${t('cart')}`}>
      <Container>
        <Typography variant="h4" component="h1" gutterBottom>
          {t('cart')}
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            {items.length === 0 ? (
              <Typography variant="h6" align="center" sx={{ my: 4 }}>
                {t('emptyCart')}
              </Typography>
            ) : (
              <List>
                {items.map((item) => (
                  <CartItem key={item.id}>
                    <Box
                      component="img"
                      src={item.image}
                      alt={t(item.name, 'products')}
                      sx={{ width: 100, height: 100, mr: 2 }}
                    />
                    <ListItemText
                      primary={t(item.name, 'products')}
                      secondary={`${item.price} ${t('currency')} ${t('perUnit')}`}
                    />
                    <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
                      <IconButton
                        onClick={() => handleQuantityChange(item.id, -1)}
                        size="small"
                      >
                        <RemoveIcon />
                      </IconButton>
                      <Typography sx={{ mx: 1 }}>{item.quantity}</Typography>
                      <IconButton
                        onClick={() => handleQuantityChange(item.id, 1)}
                        size="small"
                      >
                        <AddIcon />
                      </IconButton>
                    </Box>
                    <ListItemSecondaryAction>
                      <Typography variant="subtitle1" sx={{ mb: 1 }}>
                        {item.price * item.quantity} {t('currency')}
                      </Typography>
                      <IconButton
                        edge="end"
                        onClick={() => removeItem(item.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </CartItem>
                ))}
              </List>
            )}
          </Grid>

          <Grid item xs={12} md={4}>
            <OrderSummary>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {t('checkout')}
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary={t('subtotal')} />
                    <Typography>{subtotal} {t('currency')}</Typography>
                  </ListItem>
                  <ListItem>
                    <ListItemText primary={t('shipping')} />
                    <Typography>{shipping} {t('currency')}</Typography>
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemText primary={t('total')} />
                    <Typography variant="h6">{finalTotal} {t('currency')}</Typography>
                  </ListItem>
                </List>

                <Box component="form" sx={{ mt: 2 }}>
                  <TextField
                    fullWidth
                    label={t('email')}
                    margin="normal"
                    required
                    type="email"
                  />
                  <TextField
                    fullWidth
                    label={t('name')}
                    margin="normal"
                    required
                  />
                  <TextField
                    fullWidth
                    label={t('phone')}
                    margin="normal"
                    required
                    type="tel"
                  />
                  <TextField
                    fullWidth
                    label={t('address')}
                    margin="normal"
                    required
                    multiline
                    rows={3}
                  />
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    size="large"
                    sx={{ mt: 3 }}
                    disabled={items.length === 0}
                  >
                    {t('placeOrder')}
                  </Button>
                </Box>
              </CardContent>
            </OrderSummary>
          </Grid>
        </Grid>
      </Container>
    </MainLayout>
  );
};

export default Cart; 