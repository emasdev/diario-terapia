import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import type { User } from 'firebase/auth';
import { routes } from './routes';
import { BottomNav } from './BottomNav';
import { Header } from '@presentation/components/layout';
import { LoadingSpinner } from '@presentation/components/ui';
import {
  isFirebaseConfigured,
  subscribeToAuthChanges,
} from '@infrastructure/auth/firebase';
import { pullRecordsFromFirestore } from '@infrastructure/sync/firestoreSync';
import { LoginScreen } from '@presentation/screens/LoginScreen';
import { PrivacyProvider } from '@presentation/context/PrivacyContext';
import {
  HomeScreen,
  ThoughtsScreen,
  ThoughtsNewScreen,
  ThoughtsDetailScreen,
  SchemasScreen,
  SocialAnxietyScreen,
  HabitsScreen,
  HabitsNewScreen,
  BehavioralActivationScreen,
  HistoryScreen,
  PatternsScreen,
  ReportsScreen,
  SettingsScreen,
  NotFoundScreen
} from '@presentation/screens';

export const AppRouter = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    const unsubscribe = subscribeToAuthChanges((currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser) {
        void pullRecordsFromFirestore().catch((err) => {
          console.error('[Firestore Sync] Error al descargar registros:', err);
        });
      }
    });
    return unsubscribe;
  }, []);

  if (!authReady) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '48px 16px' }}>
        <LoadingSpinner />
      </div>
    );
  }

  if (isFirebaseConfigured && !user) {
    return <LoginScreen />;
  }

  return (
    <PrivacyProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Header />
        <main>
          <Routes>
            <Route path={routes.home} element={<HomeScreen />} />
            <Route path="/" element={<Navigate to={routes.home} replace />} />

            <Route path={routes.thoughts} element={<ThoughtsScreen />} />
            <Route path={routes.thoughtsNew} element={<ThoughtsNewScreen />} />
            <Route path="/thoughts/:id" element={<ThoughtsDetailScreen />} />
            <Route path="/thoughts/:id/edit" element={<ThoughtsNewScreen />} />

            <Route path={routes.schemas} element={<SchemasScreen />} />

            <Route path={routes.socialAnxiety} element={<SocialAnxietyScreen />} />

            <Route path={routes.habits} element={<HabitsScreen />} />
            <Route path={routes.habitsNew} element={<HabitsNewScreen />} />
          <Route path="/habits/:id/edit" element={<HabitsNewScreen />} />

            <Route path={routes.behavioralActivation} element={<BehavioralActivationScreen />} />

            <Route path={routes.history} element={<HistoryScreen />} />
            <Route path={routes.patterns} element={<PatternsScreen />} />
            <Route path={routes.reports} element={<ReportsScreen />} />
            <Route path={routes.settings} element={<SettingsScreen />} />

            <Route path={routes.notFound} element={<NotFoundScreen />} />
            <Route path="*" element={<Navigate to={routes.notFound} replace />} />
          </Routes>
        </main>
        <BottomNav />
      </BrowserRouter>
    </PrivacyProvider>
  );
};