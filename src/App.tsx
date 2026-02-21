import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import PondPhoto from './components/PondPhoto';
import MembershipDues from './components/MembershipDues';
import Events from './components/Events';
import Footer from './components/Footer';
import styles from './App.module.css';

const App: React.FC = () => {
  return (
    <div className={styles.app}>
      <Header />
      <Hero />
      <About />
      <PondPhoto />
      <Events />
      <MembershipDues />
      <Footer />
    </div>
  );
};

export default App;
