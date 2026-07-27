import { ActivityIndicator, Text, View } from "react-native";

type LoadingProps = {
    loading: boolean;
};

export default function Loading({ loading }: LoadingProps) {
    if (!loading) {
        return null
    }

    return (
        <View>
            <Text>
                <ActivityIndicator size="large" color="#2196F3" />
               
            </Text>
        </View>
    )
}