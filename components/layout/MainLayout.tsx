import React from 'react';
import Head from 'next/head';
import styled from 'styled-components';
import { AppBar, Container, Toolbar, Typography, Button, Badge, Menu, MenuItem, IconButton } from '@mui/material';
import { ShoppingCart, AdminPanelSettings, Language } from '@mui/icons-material';
import Link from 'next/link';
import { useCart } from '../../contexts/CartContext';
import { useLanguage } from '../../contexts/LanguageContext';

const StyledMain = styled.main`
  min-height: 100vh;
  padding: 4rem 0;
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const Footer = styled.footer`
  display: flex;
  flex: 1;
  padding: 2rem 0;
  border-top: 1px solid #eaeaea;
  justify-content: center;
  align-items: center;
`;

interface MainLayoutProps {
  children: React.ReactNode;
  title?: string;
}

const MainLayout: React.FC<MainLayoutProps> = ({ 
  children, 
  title = 'Pet Supplies Shop'
}) => {
  const { itemCount } = useCart();
  const { language, setLanguage, t } = useLanguage();
  const [adminMenu, setAdminMenu] = React.useState<null | HTMLElement>(null);
  const [langMenu, setLangMenu] = React.useState<null | HTMLElement>(null);

  const handleAdminMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAdminMenu(event.currentTarget);
  };

  const handleAdminMenuClose = () => {
    setAdminMenu(null);
  };

  const handleLangMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setLangMenu(event.currentTarget);
  };

  const handleLangMenuClose = () => {
    setLangMenu(null);
  };

  const handleLanguageChange = (lang: 'uk' | 'en') => {
    setLanguage(lang);
    handleLangMenuClose();
  };

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={t('heroSubtitle')} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>
              {t('petSupplies')}
            </Link>
          </Typography>
          <nav style={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              color="inherit"
              onClick={handleLangMenuOpen}
              sx={{ mr: 2 }}
            >
              <Language />
            </IconButton>
            <Menu
              anchorEl={langMenu}
              open={Boolean(langMenu)}
              onClose={handleLangMenuClose}
            >
              <MenuItem 
                onClick={() => handleLanguageChange('uk')}
                selected={language === 'uk'}
              >
                Українська
              </MenuItem>
              <MenuItem 
                onClick={() => handleLanguageChange('en')}
                selected={language === 'en'}
              >
                English
              </MenuItem>
            </Menu>

            <Link href="/catalog" style={{ textDecoration: 'none' }}>
              <Button color="inherit">{t('catalog')}</Button>
            </Link>
            <Link href="/cart" style={{ textDecoration: 'none' }}>
              <Button color="inherit">
                <Badge badgeContent={itemCount} color="error">
                  <ShoppingCart />
                </Badge>
              </Button>
            </Link>
            <Button
              color="inherit"
              onClick={handleAdminMenuOpen}
              startIcon={<AdminPanelSettings />}
            >
              {t('admin')}
            </Button>
            <Menu
              anchorEl={adminMenu}
              open={Boolean(adminMenu)}
              onClose={handleAdminMenuClose}
            >
              <MenuItem onClick={handleAdminMenuClose}>
                <Link href="/admin" style={{ color: 'inherit', textDecoration: 'none' }}>
                  {t('manageProducts')}
                </Link>
              </MenuItem>
              <MenuItem onClick={handleAdminMenuClose}>
                <Link href="/admin/analytics" style={{ color: 'inherit', textDecoration: 'none' }}>
                  {t('analytics')}
                </Link>
              </MenuItem>
            </Menu>
          </nav>
        </Toolbar>
      </AppBar>

      <Container>
        <StyledMain>{children}</StyledMain>
      </Container>

      <Footer>
        <Container>
          <Typography variant="body2" color="text.secondary" align="center">
            {t('copyright')}
          </Typography>
        </Container>
      </Footer>
    </>
  );
};

export default MainLayout; 