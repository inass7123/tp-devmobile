import React, { useState } from 'react';
import { View, Text, Button, FlatList, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
  // État pour stocker la liste des noms
  const [noms, setNoms] = useState(["Sahar", "Rexxar", "Inass"]);
  // État pour stocker le texte saisi
  const [nouveauNom, setNouveauNom] = useState("");

  // Fonction d'ajout d'un nom
  const ajouterNom = () => {
    if (nouveauNom.trim() !== "") {
      setNoms([...noms, nouveauNom]);
      setNouveauNom(""); // réinitialise le champ après ajout
    } else {
      alert("Veuillez entrer un nom !");
    }
  };

  // Fonction pour supprimer un nom
  const supprimerNom = (nomASupprimer) => {
    setNoms(noms.filter(nom => nom !== nomASupprimer));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👩‍💻 Liste des Noms :</Text>

      {/* Champ de saisie */}
      <TextInput
        style={styles.input}
        placeholder="Entrez un nom..."
        value={nouveauNom}
        onChangeText={setNouveauNom}
      />

      {/* Bouton d'ajout */}
      <Button title="Ajouter" onPress={ajouterNom} />

      {/* Liste des noms */}
      <FlatList
        data={noms}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text style={styles.item}>{item}</Text>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => supprimerNom(item)}
            >
              <Text style={styles.deleteText}>❌</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

// ---------------- Styles ----------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5FCFF',
    justifyContent: 'center'
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15
  },
  input: {
    borderColor: '#999',
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 8
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    marginVertical: 4,
    backgroundColor: '#E6E6FA',
    borderRadius: 10
  },
  item: {
    fontSize: 18,
    color: '#333'
  },
  deleteButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8
  },
  deleteText: {
    color: 'white',
    fontWeight: 'bold'
  }
});
