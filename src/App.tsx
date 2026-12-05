import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import Home from '@/pages/Home';

const Learn = lazy(() => import('@/pages/Learn'));
const Complaints = lazy(() => import('@/pages/Complaints'));
const ConditionPage = lazy(() => import('@/pages/ConditionPage'));
const Cases = lazy(() => import('@/pages/Cases'));
const CaseSim = lazy(() => import('@/pages/CaseSim'));
const Quiz = lazy(() => import('@/pages/Quiz'));
const Flashcards = lazy(() => import('@/pages/Flashcards'));
const AlgorithmList = lazy(() => import('@/pages/Algorithms').then((m) => ({ default: m.AlgorithmList })));
const AlgorithmRunner = lazy(() => import('@/pages/Algorithms').then((m) => ({ default: m.AlgorithmRunner })));
const CalculatorList = lazy(() => import('@/pages/Calculators').then((m) => ({ default: m.CalculatorList })));
const CalculatorDetail = lazy(() => import('@/pages/Calculators').then((m) => ({ default: m.CalculatorDetail })));
const Glossary = lazy(() => import('@/pages/Glossary'));
const Progress = lazy(() => import('@/pages/Progress'));
const NotFound = lazy(() => import('@/pages/NotFound'));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="learn" element={<Learn />} />
          <Route path="complaints" element={<Complaints />} />
          <Route path="condition/:id" element={<ConditionPage />} />
          <Route path="cases" element={<Cases />} />
          <Route path="cases/:id" element={<CaseSim />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="flashcards" element={<Flashcards />} />
          <Route path="algorithms" element={<AlgorithmList />} />
          <Route path="algorithms/:id" element={<AlgorithmRunner />} />
          <Route path="calculators" element={<CalculatorList />} />
          <Route path="calculators/:id" element={<CalculatorDetail />} />
          <Route path="glossary" element={<Glossary />} />
          <Route path="progress" element={<Progress />} />
          {/* Legacy URLs from v1 */}
          <Route path="specialties" element={<Learn />} />
          <Route path="chief-complaints" element={<Complaints />} />
          <Route path="case/:id" element={<CaseSim />} />
          <Route path="assessment" element={<Quiz />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
