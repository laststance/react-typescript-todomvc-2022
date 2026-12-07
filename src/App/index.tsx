import { BrowserRouter, Routes, Route } from 'react-router-dom'

import ErrorBoundary from '../ErrorBoundary'
import { NotFound } from '../NotFound'

import TodoMVC from './TodoMVC'

const App: React.FC = () => (
  <ErrorBoundary>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TodoMVC />} />
        <Route path="/active" element={<TodoMVC />} />
        <Route path="/completed" element={<TodoMVC />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </ErrorBoundary>
)

export default App
