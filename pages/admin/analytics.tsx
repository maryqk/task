import React from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  TrendingUp,
  ShoppingCart,
  People,
  AttachMoney,
} from '@mui/icons-material';
import MainLayout from '../../components/layout/MainLayout';
import styled from 'styled-components';
import { useLanguage } from '../../contexts/LanguageContext';

const StatCard = styled(Paper)`
  padding: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const IconWrapper = styled.div<{ color: string }>`
  background-color: ${props => props.color}20;
  color: ${props => props.color};
  padding: 12px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

// Mock data
const stats = {
  revenue: {
    value: '32,450 ₴',
    change: '+12.5%',
    color: '#2196f3',
    icon: AttachMoney,
    label: 'monthlyRevenue',
  },
  orders: {
    value: '84',
    change: '+8.2%',
    color: '#4caf50',
    icon: ShoppingCart,
    label: 'monthlyOrders',
  },
  customers: {
    value: '156',
    change: '+15.3%',
    color: '#ff9800',
    icon: People,
    label: 'newCustomers',
  },
  growth: {
    value: '23.5%',
    change: '+4.1%',
    color: '#f50057',
    icon: TrendingUp,
    label: 'salesGrowth',
  },
};

const topProducts = [
  { name: 'premium-dog-food', sales: 42, revenue: '18,900 ₴' },
  { name: 'cat-toy', sales: 38, revenue: '4,560 ₴' },
  { name: 'dog-shampoo', sales: 31, revenue: '5,580 ₴' },
  { name: 'cat-bed', sales: 28, revenue: '18,200 ₴' },
  { name: 'dog-vitamins', sales: 25, revenue: '5,500 ₴' },
];

const recentOrders = [
  { id: '#12345', customer: 'Іван П.', total: '850 ₴', status: 'delivered' },
  { id: '#12344', customer: 'Анна С.', total: '620 ₴', status: 'inTransit' },
  { id: '#12343', customer: 'Марія К.', total: '1,440 ₴', status: 'processing' },
  { id: '#12342', customer: 'Петро В.', total: '425 ₴', status: 'delivered' },
  { id: '#12341', customer: 'Олена М.', total: '1,850 ₴', status: 'delivered' },
];

const Analytics = () => {
  const { t } = useLanguage();

  return (
    <MainLayout title={`${t('petSupplies')} - ${t('analytics')}`}>
      <Container>
        <Box sx={{ my: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            {t('analytics')}
          </Typography>

          <Grid container spacing={3}>
            {Object.entries(stats).map(([key, stat]) => (
              <Grid item xs={12} sm={6} md={3} key={key}>
                <StatCard elevation={1}>
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      {t(stat.label)}
                    </Typography>
                    <Typography variant="h4" sx={{ my: 1 }}>
                      {stat.value}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="success.main"
                      sx={{ display: 'flex', alignItems: 'center' }}
                    >
                      {stat.change}
                    </Typography>
                  </Box>
                  <IconWrapper color={stat.color}>
                    <stat.icon />
                  </IconWrapper>
                </StatCard>
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={3} sx={{ mt: 3 }}>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  {t('topSales')}
                </Typography>
                <List>
                  {topProducts.map((product, index) => (
                    <React.Fragment key={product.name}>
                      <ListItem>
                        <ListItemText
                          primary={t(product.name, 'products')}
                          secondary={`${product.sales} ${t('sales')}`}
                        />
                        <Typography variant="subtitle1" color="primary">
                          {product.revenue}
                        </Typography>
                      </ListItem>
                      {index < topProducts.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  {t('recentOrders')}
                </Typography>
                <List>
                  {recentOrders.map((order, index) => (
                    <React.Fragment key={order.id}>
                      <ListItem>
                        <ListItemText
                          primary={`${order.id} - ${order.customer}`}
                          secondary={t(`orderStatus.${order.status}`, 'common')}
                        />
                        <Typography variant="subtitle1" color="primary">
                          {order.total}
                        </Typography>
                      </ListItem>
                      {index < recentOrders.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </MainLayout>
  );
};

export default Analytics; 