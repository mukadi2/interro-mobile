import { Link } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { isFirebaseConfigured, missingFirebaseVars } from '@/config/env';
import { Palette } from '@/constants/palette';
import { useSocialAuth } from '@/hooks/use-social-auth';
import { useTheme } from '@/hooks/use-theme';
import { authErrorMessage, authService } from '@/services/auth';

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const theme = useTheme();
  const social = useSocialAuth();
  const isRegister = mode === 'register';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!isFirebaseConfigured) return setError('Firebase non configuré: remplissez le fichier .env (voir ci-dessus).');
    if (!email.trim() || !password) return setError('Email et mot de passe requis.');
    if (isRegister && !name.trim()) return setError('Le nom est requis.');
    setError(null);
    setLoading(true);
    try {
      if (isRegister) await authService.registerEmail(name, email, password);
      else await authService.signInEmail(email, password);
    } catch (e) {
      setError(authErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const shownError = error ?? social.error;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={{ gap: 4 }}>
            <ThemedText type="subtitle">Agile Board</ThemedText>
            <ThemedText themeColor="textSecondary">
              {isRegister ? 'Créez votre compte' : 'Connectez-vous pour gérer vos projets'}
            </ThemedText>
          </View>

          {!isFirebaseConfigured ? (
            <View style={[styles.warn, { backgroundColor: Palette.warning + '26' }]}>
              <ThemedText type="smallBold">Configuration Firebase manquante</ThemedText>
              <ThemedText type="small">
                Copiez .env.example en .env puis renseignez: {missingFirebaseVars.join(', ')}. Relancez ensuite avec « pnpm start -c ».
              </ThemedText>
            </View>
          ) : null}

          {isRegister ? <Field label="Nom" value={name} onChangeText={setName} placeholder="Jean Dupont" /> : null}
          <Field
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="vous@exemple.com"
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
          />
          <Field
            label="Mot de passe"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
            autoCapitalize="none"
          />

          {shownError ? <ThemedText type="small" style={{ color: Palette.danger }}>{shownError}</ThemedText> : null}

          <Button title={isRegister ? 'Créer le compte' : 'Se connecter'} onPress={submit} loading={loading || social.busy} />

          <View style={styles.divider}>
            <View style={[styles.line, { backgroundColor: theme.backgroundSelected }]} />
            <ThemedText type="small" themeColor="textSecondary">ou</ThemedText>
            <View style={[styles.line, { backgroundColor: theme.backgroundSelected }]} />
          </View>

          <Button title="Continuer avec Google" variant="secondary" onPress={social.signInWithGoogle} disabled={!social.ready || social.busy} />
          <Button title="Continuer avec GitHub" variant="secondary" onPress={social.signInWithGithub} disabled={!social.ready || social.busy} />

          <Link href={isRegister ? '/login' : '/register'} style={{ alignSelf: 'center', marginTop: 8 }}>
            <ThemedText type="link">
              {isRegister ? 'Déjà un compte ? Se connecter' : 'Pas de compte ? S’inscrire'}
            </ThemedText>
          </Link>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 16, flexGrow: 1, justifyContent: 'center' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  warn: { borderRadius: 12, padding: 12, gap: 4 },
  line: { flex: 1, height: 1 },
});
