import { AppShell, Anchor, Group, Text } from '@mantine/core';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { PortfolioEditor } from '../features/portfolio-editor/components/PortfolioEditor';
import { PortfolioPage } from '../features/portfolio-display/components/PortfolioPage';

function EditorShell() {
  const location = useLocation();

  return (
    <AppShell header={{ height: 56 }} padding="md">
      <AppShell.Header p="md" style={{ display: 'flex', alignItems: 'center' }}>
        <Group justify="space-between" w="100%">
          <Text fw={600}>Portfolio builder</Text>
          <Group gap="md">
            <Anchor component={Link} to="/" fw={location.pathname === '/' ? 700 : 400}>
              Editor
            </Anchor>
            <Anchor component={Link} to="/portfolio" fw={location.pathname === '/portfolio' ? 700 : 400}>
              Portfolio page
            </Anchor>
          </Group>
        </Group>
      </AppShell.Header>
      <AppShell.Main>
        <PortfolioEditor />
      </AppShell.Main>
    </AppShell>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<EditorShell />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
