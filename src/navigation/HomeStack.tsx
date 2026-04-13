/**
 * 홈 스택 네비게이터
 * HomeScreen(일정 목록) → AddTaskScreen(일정 추가) 흐름을 관리한다.
 */

import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Routes } from "./routes";
import type { HomeStackParamList } from "./routes";
import HomeScreen from "@/screens/HomeScreen";
import AddTaskScreen from "@/screens/AddTaskScreen";
import { useTheme } from "@/hooks/useTheme";

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack(): React.JSX.Element {
	const { colors,fontWeight } = useTheme();
	return (
		<Stack.Navigator
			initialRouteName={Routes.HOME}
			screenOptions={{
				headerStyle: { backgroundColor: colors.background},
				headerTintColor: colors.text,
				headerTitleStyle: { fontWeight: fontWeight.bold },
			}}
		>
			<Stack.Screen
				name={Routes.HOME}
				component={HomeScreen}
				options={{ title: "내 일정" }}
			/>
			<Stack.Screen
				name={Routes.ADD_TASK}
				component={AddTaskScreen}
				options={{ title: "일정 추가" }}
			/>
		</Stack.Navigator>
	);
}
