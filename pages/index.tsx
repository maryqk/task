import React from 'react';
import type { NextPage } from 'next';
import { Box, Button, Container, Grid, Typography } from '@mui/material';
import MainLayout from '../components/layout/MainLayout';
import { useLanguage } from '../contexts/LanguageContext';
import styled from 'styled-components';
import Link from 'next/link';

const HeroSection = styled.div`
  background: linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%);
  color: white;
  padding: 4rem 0;
  margin-bottom: 2rem;
`;

const FeaturedSection = styled.section`
  padding: 2rem 0;
`;

const CategoryBox = styled(Box)`
  height: 200px;
  background-color: #f5f5f5;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  color: inherit;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    background-color: #e8e8e8;
  }
`;

const Home: NextPage = () => {
  const { t } = useLanguage();

  return (
    <MainLayout title={`${t('petSupplies')} - ${t('home')}`}>
      <HeroSection>
        <Container>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h2" component="h1" gutterBottom>
                {t('heroTitle')}
              </Typography>
              <Typography variant="h5" paragraph>
                {t('heroSubtitle')}
              </Typography>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                href="/catalog"
              >
                {t('toCatalog')}
              </Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  height: 300,
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  borderRadius: 2
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </HeroSection>

      <FeaturedSection>
        <Container>
          <Typography variant="h3" component="h2" gutterBottom align="center">
            {t('popularCategories')}
          </Typography>
          <Grid container spacing={4}>
            {['food', 'toys', 'accessories', 'care'].map((category) => (
              <Grid item xs={12} sm={6} md={3} key={category}>
                <Link href={`/catalog?category=${category}`} passHref style={{ textDecoration: 'none' }}>
                  <CategoryBox>
                    <Typography variant="h5">{t(category, 'categories')}</Typography>
                  </CategoryBox>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Container>
      </FeaturedSection>
    </MainLayout>
  );
};

export default Home; 