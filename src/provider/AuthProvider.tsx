import React, { createContext, useState, useEffect } from 'react';
import { supabase } from '../initSupabase';
import { Session } from '@supabase/supabase-js';
type ContextProps = {
	user: null | boolean;
	session: Session | null;
	hasProfile: boolean | null;
};

const AuthContext = createContext<Partial<ContextProps>>({});

interface Props {
	children: React.ReactNode;
}

const AuthProvider = (props: Props) => {
	// user null = loading
	const [user, setUser] = useState<null | boolean>(null);
	const [session, setSession] = useState<Session | null>(null);
	const [hasProfile, setHasProfile] = useState<boolean | null>(null);

	const checkProfile = async (userId: string) => {
		try {
			const { data, error } = await supabase
				.from('profiles')
				.select('id')
				.eq('id', userId)
				.single();

			setHasProfile(!!data && !error);
		} catch (error) {
			setHasProfile(false);
		}
	};

	useEffect(() => {
		// Obtener la sesión actual usando getSession() en lugar de session()
		supabase.auth.getSession().then(({ data: { session } }) => {
			setSession(session);
			setUser(session ? true : false);
			if (session?.user.id) {
				checkProfile(session.user.id);
			}
		});

		// Escuchar cambios de autenticación
		const { data: { subscription } } = supabase.auth.onAuthStateChange(
			async (event, session) => {
				console.log(`Supabase auth event: ${event}`);
				setSession(session);
				setUser(session ? true : false);
				if (session?.user.id) {
					checkProfile(session.user.id);
				} else {
					setHasProfile(null);
				}
			}
		);

		return () => {
			subscription.unsubscribe();
		};
	}, []);

	return (
		<AuthContext.Provider
			value={{
				user,
				session,
				hasProfile,
			}}
		>
			{props.children}
		</AuthContext.Provider>
	);
};

export { AuthContext, AuthProvider };
