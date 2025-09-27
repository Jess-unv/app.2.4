import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from "react-native";
import { getTopHeadlines, Article } from "../api/newsApi";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useTheme } from "../context/ThemeContext";
import NewsCard from "../components/NewsCard";

type HomeNavProp = StackNavigationProp<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: { navigation: HomeNavProp }) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const { colors } = useTheme();

  useEffect(() => {
    const loadNews = async () => {
      const news = await getTopHeadlines();
      setArticles(news);
      setLoading(false);
    };
    loadNews();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.header, { color: colors.text }]}>Ultimas Noticias</Text>
      <FlatList
        data={articles}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <NewsCard
            article={item}
            onPress={() => navigation.navigate("NewsDetail", { article: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 15 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
