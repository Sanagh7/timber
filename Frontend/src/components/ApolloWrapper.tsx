'use client';

import { ApolloProvider } from '@apollo/client';
import client from '@/lib/apollo-client';
import { AuthProvider } from '@/hooks/useAuth';

interface ApolloWrapperProps {
  children: React.ReactNode;
}

export default function ApolloWrapper({ children }: ApolloWrapperProps) {
  return (
    <ApolloProvider client={client}>
      <AuthProvider>
        {children}
      </AuthProvider>
    </ApolloProvider>
  );
}
