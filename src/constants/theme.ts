/**
 * 앱 전체 테마 정의 (색상, 타이포그래피, 간격)
 * Light / Dark 모드별 색상 팔레트를 관리한다.
 * 컴포넌트에서 직접 값을 사용하지 않고 theme을 통해 참조한다.
 */

export interface ThemeColors {
	/** 기본 배경색 */
	background: string;
	/** 카드, 모달 등 표면 배경색 */
	surface: string;
	/** 주요 텍스트 색상 */
	text: string;
	/** 보조 텍스트 색상 (설명, 힌트) */
	textSecondary: string;
	/** 비활성 텍스트, 플레이스홀더 */
	textDisabled: string;
	/** 프라이머리 액션 색상 (버튼, 링크) */
	primary: string;
	/** 프라이머리 위의 텍스트 색상 */
	primaryText: string;
	/** 구분선, 보더 색상 */
	border: string;
	/** 위험 동작 색상 (삭제, 비상 해제) */
	danger: string;
	/** 성공 상태 색상 (완료) */
	success: string;
	/** 경고 상태 색상 */
	warning: string;
	/** 아이콘 기본 색상 */
	icon: string;
	/** 비활성 아이콘 색상 */
	iconDisabled: string;
}

/** 폰트 크기 개별 상수 */
export const fontSize = {
	xs: 12,
	sm: 14,
	md: 16,
	lg: 20,
	xl: 24,
	xxl: 32,
} as const;

/** 폰트 굵기 개별 상수 */
export const fontWeight = {
	regular: "400" as const,
	medium: "500" as const,
	semibold: "600" as const,
	bold: "700" as const,
};

/** 텍스트 스타일 조합 — 필요 시 프리셋을 추가해서 확장 */
export interface Typography {}

export const typography: Typography = {
	// heading: { fontSize: fontSize.xl, lineHeight: 32, fontWeight: fontWeight.bold },
};

/** 간격 단위 (4px 배수 체계) */
export interface Spacing {
	/** 4px — 아이콘과 텍스트 사이 등 최소 간격 */
	xs: number;
	/** 8px — 같은 그룹 내 요소 간격 */
	sm: number;
	/** 16px — 카드 내부 패딩, 리스트 아이템 간격 */
	md: number;
	/** 24px — 섹션 간 간격 */
	lg: number;
	/** 32px — 화면 좌우 패딩, 큰 섹션 간격 */
	xl: number;
	/** 48px — 화면 상하 여백 등 최대 간격 */
	xxl: number;
}

export const spacing: Spacing = {
	xs: 4,
	sm: 8,
	md: 16,
	lg: 24,
	xl: 32,
	xxl: 48,
};

export interface Theme {
	dark: boolean;
	colors: ThemeColors;
	typography: Typography;
	spacing: Spacing;
	fontSize: typeof fontSize;
	fontWeight: typeof fontWeight;
}

export const lightTheme: Theme = {
	dark: false,
	typography,
	spacing,
	fontSize,
	fontWeight,
	colors: {
		background: "#FFFFFF",
		surface: "#F5F5F5",
		text: "#1A1A1A",
		textSecondary: "#666666",
		textDisabled: "#AAAAAA",
		primary: "#1A1A1A",
		primaryText: "#FFFFFF",
		border: "#E0E0E0",
		danger: "#E53935",
		success: "#43A047",
		warning: "#FB8C00",
		icon: "#333333",
		iconDisabled: "#CCCCCC",
	},
};

export const darkTheme: Theme = {
	dark: true,
	typography,
	spacing,
	fontSize,
	fontWeight,
	colors: {
		background: "#121212",
		surface: "#1E1E1E",
		text: "#F0F0F0",
		textSecondary: "#A0A0A0",
		textDisabled: "#555555",
		primary: "#F0F0F0",
		primaryText: "#121212",
		border: "#2C2C2C",
		danger: "#EF5350",
		success: "#66BB6A",
		warning: "#FFA726",
		icon: "#E0E0E0",
		iconDisabled: "#555555",
	},
};
