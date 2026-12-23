import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/home/Hero';
import UcabTutoring from '../components/home/UcabTutoring';
import Testimonials from '../components/home/Testimonials';
import FeaturedProjects from '../components/home/FeaturedProjects';
import CTASection from '../components/home/CTASection';

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>CodeMentor — Archivo de tutorías UCAB, recursos y proyectos</title>
        <meta name="description" content="CodeMentor cerró su etapa de tutorías personalizadas al completar la carga académica. El sitio queda como archivo de recursos, proyectos y reseñas verificadas. Talleres gratuitos para grupos con solicitud anticipada." />
      </Helmet>

      <Hero />
      <UcabTutoring />
      <Testimonials />
      <FeaturedProjects />
      <CTASection />
    </>
  );
};

export default HomePage;
