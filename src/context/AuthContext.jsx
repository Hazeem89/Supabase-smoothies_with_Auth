import { createContext, useContext, useState, useEffect } from 'react';
import supabase from '../config/supabaseClient';

// Export AuthContext so components can import it directly if needed
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Set up auth state listener FIRST (before getting session)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('Auth event:', event); // Debug: see what events fire
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    // 2. Handle email confirmation token if present in URL
    const handleEmailConfirmation = async () => {
      const params = new URLSearchParams(window.location.search);
      const token_hash = params.get('token_hash');
      const type = params.get('type');

      console.log('URL params:', { token_hash: token_hash ? 'present' : 'none', type });

      // If there's a confirmation token in the URL, verify it
      if (token_hash && type) {
        console.log('Attempting to verify email with type:', type);

        const { data, error } = await supabase.auth.verifyOtp({
          token_hash,
          type: type,
        });

        if (error) {
          console.error('Error verifying email:', error.message, error);
        } else {
          console.log('Email confirmed successfully!', data);
          // Clean up the URL after successful verification
          window.history.replaceState({}, '', window.location.pathname);
        }
      }
    };

    // 3. Get the initial session
    const getInitialSession = async () => {
      // First handle any email confirmation tokens
      await handleEmailConfirmation();

      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) {
        console.error('Error getting session:', error.message);
      }
      setUser(session?.user ?? null);
      setLoading(false);
    };

    getInitialSession();

    // 3. Cleanup subscription when component unmounts
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Sign out function
  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Error signing out:', error.message);
    }
    // onAuthStateChange will automatically set user to null
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};

    
