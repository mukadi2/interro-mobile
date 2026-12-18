import { Alert, Platform } from 'react-native';

export function confirmDelete(what: string, onConfirm: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm(`Supprimer ${what} ?`)) onConfirm();
    return;
  }
  Alert.alert('Confirmation', `Supprimer ${what} ?`, [
    { text: 'Annuler', style: 'cancel' },
    { text: 'Supprimer', style: 'destructive', onPress: onConfirm },
  ]);
}

export function notifyError(message: string) {
  if (Platform.OS === 'web') window.alert(message);
  else Alert.alert('Erreur', message);
}
