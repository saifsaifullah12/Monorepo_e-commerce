import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';

const ProductListScreen = ({ navigation }: any) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3000/api/products')
            .then(res => res.json())
            .then(json => {
                setProducts(json.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const renderItem = ({ item }: any) => (
        <TouchableOpacity
            onPress={() => navigation.navigate('ProductDetails', { productId: item.id })}
            className="bg-slate-800 p-4 mb-4 rounded-xl border border-slate-700 flex-row items-center"
        >
            <View className="w-16 h-16 bg-slate-700 rounded-lg justify-center items-center mr-4">
                <Text className="text-3xl">{item.image}</Text>
            </View>
            <View className="flex-1 justify-center">
                <Text className="text-white font-bold text-lg mb-1">{item.name}</Text>
                <Text className="text-violet-400 font-semibold">{item.price}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView className="flex-1 bg-slate-900">
            <View className="px-6 py-4 flex-row justify-between items-center bg-slate-800 border-b border-slate-700">
                <Text className="text-2xl font-bold text-white">Products</Text>
                <View className="flex-row items-center">
                    <TouchableOpacity onPress={() => navigation.replace('Login')} className="mr-4">
                        <Text className="text-red-400 font-semibold text-lg">Logout</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
                        <Text className="text-violet-400 font-semibold text-lg">Cart</Text>
                    </TouchableOpacity>
                </View>
            </View>
            {loading ? (
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size="large" color="#8b5cf6" />
                </View>
            ) : (
                <FlatList
                    data={products}
                    renderItem={renderItem}
                    keyExtractor={(item: any) => String(item.id)}
                    contentContainerStyle={{ padding: 24 }}
                />
            )}
        </SafeAreaView>
    );
};

export default ProductListScreen;
