// import {ContentProvider,useContent} from "../cms/ContentProvider.jsx";
// import SeoHead from "../seo/SeoHead.jsx";
// const AdminApp = React.lazy(() => import('../admin/AdminApp.jsx'));
// import Testimonials from "../pages/testimonials/Testimonials.jsx";
// import PrivacyPolicy from "../pages/privacy-policy/PrivacyPolicy.jsx";
// import React, {useState,useEffect} from "react";
// import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
// import Button from "../components/common/Button.jsx";
// import Header from "../components/layout/Header.jsx";
// import Footer from "../components/layout/Footer.jsx";
// import Division from "../pages/division/Division.jsx";
// import Home from "../pages/home/Home.jsx";
// import About from "../pages/about/About.jsx";
// import Services from "../pages/services/Services.jsx";
// import Service from "../pages/service/Service.jsx";
// import Projects from "../pages/projects/Projects.jsx";
// import Project from "../pages/project/Project.jsx";
// import Blogs from "../pages/blogs/Blogs.jsx";
// import FAQ from "../pages/faq/FAQ.jsx";
// import Contact from "../pages/contact/Contact.jsx";
// import Missing from "../pages/missing/Missing.jsx";
// import {services,projects,blogs,faq} from "../data/content.js";

// function PublicApp(){const {settings}=useContent();const l=useLocation();useEffect(()=>{window.scrollTo(0,0)},[l.pathname]);if(l.pathname==='/admin'||l.pathname.startsWith('/admin/'))return <><SeoHead/><Routes><Route path='/admin/*' element={<React.Suspense fallback={<p role="status">Loading admin…</p>}><AdminApp/></React.Suspense>}/></Routes></>;return <div className={l.pathname==='/construction'?'site construction':'site'}><SeoHead/>{l.pathname!=='/'&&<Header/>}<Routes><Route path="/" element={<Home/>}/><Route path="/construction" element={<Division type="construction"/>}/><Route path="/interior" element={<Division type="interior"/>}/><Route path="/about-us" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/services/:id" element={<Service/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:id" element={<Project/>}/><Route path="/blogs" element={<Blogs/>}/><Route path="/faq" element={<FAQ/>}/><Route path="/contact-us" element={<Contact/>}/><Route path="/privacy-policy" element={<PrivacyPolicy/>}/><Route path="/testimonials" element={<Testimonials/>}/><Route path="*" element={<Missing/>}/></Routes>{l.pathname!=='/'&&<Footer/>}<a className="whatsapp" href={"https://wa.me/"+settings.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">WhatsApp ↗</a></div>}
// export default function App(){return <ContentProvider><PublicApp/></ContentProvider>}




import React, { useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

// CMS and SEO
import { ContentProvider, useContent } from "../cms/ContentProvider.jsx";
import SeoHead from "../seo/SeoHead.jsx";

// Layout Components
import Header from "../components/layout/Header.jsx";
import Footer from "../components/layout/Footer.jsx";

// Public Pages
import Home from "../pages/home/Home.jsx";
import Division from "../pages/division/Division.jsx";
import About from "../pages/about/About.jsx";
import Services from "../pages/services/Services.jsx";
import Service from "../pages/service/Service.jsx";
import Projects from "../pages/projects/Projects.jsx";
import Project from "../pages/project/Project.jsx";
import Blogs from "../pages/blogs/Blogs.jsx";
import FAQ from "../pages/faq/FAQ.jsx";
import Contact from "../pages/contact/Contact.jsx";
import PrivacyPolicy from "../pages/privacy-policy/PrivacyPolicy.jsx";
import Testimonials from "../pages/testimonials/Testimonials.jsx";
import Missing from "../pages/missing/Missing.jsx";

// Lazy Load Admin Panel
const AdminApp = lazy(() => import("../admin/AdminApp.jsx"));

function PublicApp() {
  const { settings } = useContent();
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  const isAdminPage =
    location.pathname === "/admin" ||
    location.pathname.startsWith("/admin/");

  const isConstructionPage =
    location.pathname === "/construction";

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Admin Panel Routes
  if (isAdminPage) {
    return (
      <>
        <SeoHead />

        <Routes>
          <Route
            path="/admin/*"
            element={
              <Suspense fallback={<p role="status">Loading admin…</p>}>
                <AdminApp />
              </Suspense>
            }
          />
        </Routes>
      </>
    );
  }

  // Public Website Routes
  return (
    <div className={isConstructionPage ? "site construction" : "site"}>
      <SeoHead />

      {!isHomePage && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/construction"
          element={<Division type="construction" />}
        />

        <Route
          path="/interior"
          element={<Division type="interior" />}
        />

        <Route path="/about-us" element={<About />} />

        <Route path="/services" element={<Services />} />

        <Route path="/services/:id" element={<Service />} />

        <Route path="/projects" element={<Projects />} />

        <Route path="/projects/:id" element={<Project />} />

        <Route path="/blogs" element={<Blogs />} />

        <Route path="/faq" element={<FAQ />} />

        <Route path="/contact-us" element={<Contact />} />

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />

        <Route path="/testimonials" element={<Testimonials />} />

        <Route path="*" element={<Missing />} />
      </Routes>

      {!isHomePage && <Footer />}

      {/* Floating WhatsApp Button */}
      <a
        className="whatsapp"
        href={"https://wa.me/" + settings.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        WhatsApp ↗
      </a>
    </div>
  );
}

export default function App() {
  return (
    <ContentProvider>
      <PublicApp />
    </ContentProvider>
  );
}
