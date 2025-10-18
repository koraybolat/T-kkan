import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import MarketsProductSelect from './pages/MarketsProductSelect';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/market-select" element={<MarketsProductSelect />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
