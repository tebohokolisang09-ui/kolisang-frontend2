import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import AllReviews from "./pages/AllReviews";
import MovieDetails from "./pages/MovieDetails";
import MyReviews from "./pages/MyReviews";
import Profile from "./pages/Profile";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return unsubscribe;
  }, []);

  const logout = () => auth.signOut();

  return (
    <Router>
      {/* Header Navbar */}
      <Header user={user} logout={logout} />

      {/* Main Content */}
      <div style={{ minHeight: "80vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reviews" element={<AllReviews />} />
          <Route path="/movie/:movieId" element={<MovieDetails user={user} />} />

          {/* Protected Routes */}
          <Route 
            path="/my-reviews" 
            element={
              <ProtectedRoute user={user}>
                <MyReviews user={user} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute user={user}>
                <Profile user={user} />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>

      {/* Footer */}
      <Footer />
    </Router>
  );
}

export default App;
