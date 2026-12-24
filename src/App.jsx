
import { Routes, Route } from "react-router-dom";

import Layout from "./webLayouts/Layout";
import Home from "./sitepages/home/Home";
import AboutPage from "./sitepages/aboutpage/AboutPage";
import GalleryPage from "./sitepages/gallerypage/GalleryPage";
import ChairmanPage from "./sitepages/ChairmanPage/chairmanpage";
import DirectorPage from "./sitepages/DirectorPage/DirectorPage";
import Commerce from "./components/commerce/commerce";
import History from "./components/history/history";
import TCASWGallery from "./sitepages/TCASWGallery/TCASWGallery";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />

           <Route
          path="/management/chairman"
          element={<ChairmanPage />}
        />

             <Route
          path="management/director"
          element={<DirectorPage />}
        />
   

            <Route
          path="departments/commerce"
          element={<Commerce />}
        />

          <Route
          path="departments/History"
          element={<History />}
        />

              <Route
          path="TCASWGallery"
          element={<TCASWGallery />}
        />


        {/* Future Pages */}
        {/* <Route path="/about" element={<About />} /> */}
        {/* <Route path="/admissions" element={<Admissions />} /> */}
        {/* <Route path="/contact" element={<Contact />} /> */}
      </Route>
    </Routes>
  );
};

export default AppRoutes;
