import { View, Text, Button, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Home() {
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Sobre o app</Text>
                <Text style={styles.subtitle}>Native Review</Text>
                <Text style={styles.description}>
                    Este aplicativo foi criado para demonstrar navegação entre páginas, estilização de componentes e exibição de conteúdo dinâmico usando Expo Router e React Native.
                </Text>
                <Text style={styles.sectionTitle}>Tecnologias utilizadas:</Text>
                <View style={styles.techList}>
                    <View style={styles.techItem}>
                        <Text style={styles.techIcon}>⚛️</Text>
                        <Text style={styles.techText}>React Native</Text>
                    </View>
                    <View style={styles.techItem}>
                        <Text style={styles.techIcon}>🚀</Text>
                        <Text style={styles.techText}>Expo</Text>
                    </View>
                    <View style={styles.techItem}>
                        <Text style={styles.techIcon}>🗂️</Text>
                        <Text style={styles.techText}>Expo Router</Text>
                    </View>
                    <View style={styles.techItem}>
                        <Text style={styles.techIcon}>📜</Text>
                        <Text style={styles.techText}>JavaScript</Text>
                    </View>
                </View>
            </View>
            <Link href="/" asChild>
                <Button title="Voltar para Home" />
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    techList: {
        marginTop: 12,
        width: '100%',
    },
    techItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 6,
        justifyContent: 'flex-start',
    },
    techIcon: {
        fontSize: 20,
        marginRight: 10,
    },
    techText: {
        fontSize: 15,
        color: '#555',
        textAlign: 'left',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        marginVertical: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 4,
        width: '90%',
        alignSelf: 'center',
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center', 
    },      
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 18,
        color: '#ab43caff',
        marginTop: 8,
        fontWeight: '600',
        textAlign: 'center',
    },
    description: {
        fontSize: 16,
        color: '#333',
        marginVertical: 12,
        textAlign: 'center',
        paddingHorizontal: 12,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 16,
        color: '#ab43caff',
        textAlign: 'center',
    },
    tech: {
        fontSize: 15,
        color: '#555',
        textAlign: 'center',
        marginTop: 4,
    },
});