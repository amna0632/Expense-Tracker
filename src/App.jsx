import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Navigation from "./components/Navigation";

import { AppLayout, MainContent } from "./styles/AppStyles";

import Overview from "./components/pages/Overview";
import Balance from "./components/pages/Balance";
import Transactions from "./components/pages/Transactions";
import Analytics from "./components/pages/Analytics";
import Budget from "./components/pages/Budget";
import Settings from "./components/pages/Settings";

function App() {
  return (
    <AppLayout>
      <Header />

      <Navigation />

      <MainContent>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/balance" element={<Balance />} />
          <Route
            path="/transactions"
            element={<Transactions />}
          />
          <Route
            path="/analytics"
            element={<Analytics />}
          />
          <Route path="/budget" element={<Budget />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </MainContent>
    </AppLayout>
  );
}

export default App;