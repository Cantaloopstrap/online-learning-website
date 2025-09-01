import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { faCss3Alt } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Programs from "./pages/Programs";
import Roadmap from "./pages/Roadmap";
import RoadmapDetail from "./pages/RoadmapDetail";
import About from "./pages/About";
import Forum from "./pages/Forum";
import ForumDetail from "./pages/ForumDetail";
import Documentaries from "./pages/Documentaries";
import NotFound from "./pages/NotFound";
import ApiTest from "./pages/ApiTest";
import ProgramDetail from "./pages/ProgramDetail";
import PostDetail from "./pages/PostDetail";
import NewPost from "./pages/NewPost";
import CertificationDetail from "./pages/CertificationDetail";
import Certifications from "./pages/Certifications";

// Add Font Awesome icons to library
library.add(fas, fab);

function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/:id" element={<ProgramDetail />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/certifications/:id" element={<CertificationDetail />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/roadmap/:id" element={<RoadmapDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/forum/:id" element={<ForumDetail />} />
          <Route path="/forum/discussions" element={<Forum />} />
          <Route path="/forum/post/new" element={<NewPost />} />
          <Route path="/forum/post/:id" element={<PostDetail />} />
          <Route path="/documentaries" element={<Documentaries />} />
          <Route path="/api-test" element={<ApiTest />} />
          {/* Catch all route for 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
