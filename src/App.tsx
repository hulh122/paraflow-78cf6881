import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Settings from './pages/Settings';
import Compose from './pages/Compose';
import Auth from './pages/Auth';
import EmailDetail from './pages/EmailDetail';

// 获取基础路径，处理生产环境的子路径
// 在生成应用时，这个值会被替换为实际的仓库名
const basename = import.meta.env.PROD ? '/paraflow-78cf6881' : '';

function App() {
  return (
    <Router basename={basename}>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/compose" element={<Compose />} />
          <Route path="/email/:id" element={<EmailDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;