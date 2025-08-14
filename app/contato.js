import { View, Text, Button, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Contato() {
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Entre em contato comigo!</Text>
                <Text style={styles.info}><Text style={styles.icon}>📧</Text> Email: anna.b.alves7@aluno.senai.br</Text>
                <Text style={styles.info}><Text style={styles.icon}>💬</Text> WhatsApp: (99) 99999-9999</Text>
                <Text style={styles.description}>
                    Pode me chamar para dúvidas, sugestões ou só para bater um papo! 😉
                </Text>
            </View>
            <Link href="/" asChild>
                <Button title="Voltar para Home" />
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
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
    icon: {
        fontSize: 18,
        marginRight: 6,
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
        color: '#1E90FF',
        marginTop: 8,
        fontWeight: '600',
        textAlign: 'center',
    },
    info: {
        fontSize: 16,
        color: '#333',
        marginTop: 8,
        textAlign: 'center',
    },
    description: {
        fontSize: 15,
        color: '#555',
        marginVertical: 16,
        textAlign: 'center',
        paddingHorizontal: 12,
    },
});