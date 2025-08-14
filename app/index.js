import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export default function Home() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}> 🏠 Página Inicial</Text>
            <Text style={{ fontSize: 16, marginVertical: 12, textAlign: 'center' }}>
                Bem-vindo! Explore as páginas do app usando os botões abaixo:
            </Text>
            <View style={styles.buttonGroup}>
                <Link href="/produtos" asChild>
                    <TouchableOpacity style={styles.customButton}>
                        <Text style={styles.buttonText}>Ir para Produtos</Text>
                    </TouchableOpacity>
                </Link>
                <Link href="/sobre" asChild>
                    <TouchableOpacity style={styles.customButton}>
                        <Text style={styles.buttonText}>Ir para Sobre</Text>
                    </TouchableOpacity>
                </Link>
                <Link href="/contato" asChild>
                    <TouchableOpacity style={styles.customButton}>
                        <Text style={styles.buttonText}>Ir para Contato</Text>
                    </TouchableOpacity>
                </Link>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center', 
    },      
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    buttonGroup: {
        marginTop: 16,
        width: '80%',
    },
    customButton: {
        marginVertical: 8,
        backgroundColor: '#ab43caff',
        borderRadius: 10,
        alignItems: 'center',
        paddingVertical: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
});