import type { ReactNode } from 'react';
import { Component } from 'react';
import { useTranslation } from 'react-i18next';

type BoundaryState = Readonly<{ hasError: boolean }>;

/**
 * Global error boundary that does not render stacks or user text.
 */
export class AppErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  public constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  public static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  public override componentDidCatch(): void {
    this.setState({ hasError: true });
  }

  public override render(): ReactNode {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}

function ErrorFallback(): ReactNode {
  const { t } = useTranslation();
  return (
    <main>
      <h1>{t('errors.unexpected')}</h1>
    </main>
  );
}
