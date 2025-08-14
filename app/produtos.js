import { View, Text, Button, StyleSheet, Image, ScrollView } from 'react-native';
import { Link } from 'expo-router';

export default function Produtos() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Produtos</Text>
            <Text style={styles.subtitle}>Confira minha seleção especial:</Text>
            <View style={styles.list}>
                <View style={styles.card}>
                    <Image source={{ uri: 'https://res.cloudinary.com/beleza-na-web/image/upload/w_1500,f_auto,fl_progressive,q_auto:eco,w_800/v1/imagens/products/B83188/fotos_0012s_0003_blue4.jpg' }} style={styles.cardImage} />
                    <Text style={styles.cardTitle}>Malbec Bleu Desodorante</Text>
                </View>
                <View style={styles.card}>
                    <Image source={{ uri: 'https://dcdn-us.mitiendanube.com/stores/001/803/859/products/egeo-dolce-desodorante-colonia-90ml-02-1-babd2fe83d1da95e5817052780915165-1024-1024.png' }} style={styles.cardImage} />
                    <Text style={styles.cardTitle}>Egeo Dolce Desodorante Colônia</Text>
                </View>
                <View style={styles.card}>
                    <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI5bEBgltBKXXjdJl4YreQBStLOZwETa_teA&s' }} style={styles.cardImage} />
                    <Text style={styles.cardTitle}>Lily Eau de Parfum</Text>
                </View>
                <View style={styles.card}>
                    <Image source={{ uri: 'https://images.tcdn.com.br/img/img_prod/548128/cuide_se_bem_deleite_locao_cremosa_hidratante_corporal_o_boticario_336_1_58053a534152560a0ea41bb7901a444e.jpg' }} style={styles.cardImage} />
                    <Text style={styles.cardTitle}>Cuide-se Bem Loção Hidratante</Text>
                </View>
            </View>
            
            <Link href="/" asChild>
                <Button title="Voltar para Home" />
            </Link>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 14,
        padding: 16,
        marginBottom: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 4,
        width: 220,
        alignSelf: 'center',
    },
    cardImage: {
        width: 80,
        height: 80,
        borderRadius: 10,
        marginBottom: 10,
        backgroundColor: '#eee',
    },
    cardTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#120f13ff',
        textAlign: 'center',
    },
    product: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    image: {
        width: 40,
        height: 40,
        marginRight: 12,
        borderRadius: 8,
        backgroundColor: '#eee',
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
        color: '#873f9cff',
        marginTop: 8,
        fontWeight: '600',
        textAlign: 'center',
    },
    list: {
        marginVertical: 16,
        alignItems: 'flex-start',
    },
    item: {
        fontSize: 16,
        color: '#333',
        marginBottom: 4,
    },
    description: {
        fontSize: 15,
        color: '#555',
        marginBottom: 16,
        textAlign: 'center',
        paddingHorizontal: 12,
    },
});