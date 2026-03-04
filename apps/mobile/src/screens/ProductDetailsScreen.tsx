import React, { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';

const ProductDetailsScreen = ({ route, navigation }: any) => {
    const { productId } = route.params;
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [addedToCart, setAddedToCart] = useState(false);

    useEffect(() => {
        fetch(`http://localhost:3000/api/products/${productId}`)
            .then(res => res.json())
            .then(json => {
                setProduct(json.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [productId]);

    const handleAddToCart = () => {
        // Simulate adding to cart
        setAddedToCart(true);
        setTimeout(() => {
            navigation.navigate('Cart');
        }, 500);
    };

    return (
        <SafeAreaView className="flex-1 bg-slate-900">
            {loading ? (
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size="large" color="#8b5cf6" />
                </View>
            ) : !product ? (
                <View className="flex-1 justify-center items-center">
                    <Text className="text-white text-lg">Product not found</Text>
                    <TouchableOpacity onPress={() => navigation.goBack()} className="mt-4">
                        <Text className="text-violet-400">Go Back</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <ScrollView contentContainerStyle={{ padding: 24 }}>
                    <View className="bg-slate-800 rounded-3xl p-8 items-center justify-center mb-8 border border-slate-700 h-64">
                        <Text className="text-8xl">{product.image}</Text>
                    </View>

                    <Text className="text-3xl font-bold text-white mb-2">{product.name}</Text>
                    <Text className="text-2xl font-semibold text-violet-400 mb-6">{product.price}</Text>

                    <Text className="text-slate-300 text-lg leading-relaxed mb-12">
                        {product.description}
                    </Text>

                    <TouchableOpacity
                        onPress={handleAddToCart}
                        className={`py-4 rounded-xl items-center shadow-lg ${addedToCart ? 'bg-green-600 shadow-green-900/50' : 'bg-violet-600 shadow-violet-900/50 active:bg-violet-700'
                            }`}
                    >
                        <Text className="text-white font-bold text-lg">
                            {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
                        </Text>
                    </TouchableOpacity>
                </ScrollView>
            )}
        </SafeAreaView>
    );
};

export default ProductDetailsScreen;
