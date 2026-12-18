import { theme, type ThemeConfig } from 'antd'

/* Mesmas cores do @theme em index.css, usadas como tokens do antd. */
export const C = {
  cream: '#f5f7fb',
  cream2: '#e9eef6',
  sand: '#d5deeb',
  oak: '#8aa0c2',
  walnut: '#1a7a2c',
  walnutDark: '#0c1f5c',
  ink: '#07123a',
  ink2: '#11205a',
  brass: '#1e8f38',
  brassLight: '#86d99a',
  brassDark: '#146b2a',
  whats: '#25D366',
}

const FONT = '"Manrope Variable", ui-sans-serif, system-ui, "Segoe UI", Roboto, Arial, sans-serif'

export const lightTheme: ThemeConfig = {
  hashed: false,
  token: {
    colorPrimary: C.brass,
    colorInfo: C.brass,
    colorLink: C.walnut,
    colorLinkHover: C.brassDark,
    colorText: C.ink,
    colorTextSecondary: 'rgba(7, 18, 58, 0.68)',
    colorTextPlaceholder: 'rgba(7, 18, 58, 0.4)',
    colorBorder: C.sand,
    colorBorderSecondary: '#dfe6f0',
    colorBgContainer: '#ffffff',
    colorBgLayout: C.cream,
    colorError: '#b3412e',
    fontFamily: FONT,
    fontSize: 15,
    borderRadius: 12,
    borderRadiusLG: 20,
    borderRadiusSM: 8,
    controlHeight: 42,
    controlHeightLG: 52,
    controlOutline: 'rgba(30, 143, 56, 0.28)',
    motionDurationMid: '0.25s',
    boxShadowSecondary: '0 18px 40px -12px rgba(12, 31, 92, 0.25)',
  },
  components: {
    Button: {
      primaryColor: '#ffffff',
      fontWeight: 700,
      primaryShadow: '0 10px 24px -10px rgba(20, 107, 42, 0.55)',
      defaultShadow: 'none',
      contentFontSizeLG: 16,
      paddingInlineLG: 28,
      defaultGhostColor: C.cream,
      defaultGhostBorderColor: 'rgba(245, 247, 251, 0.3)',
    },
    Input: { paddingBlockLG: 12, activeShadow: '0 0 0 3px rgba(30, 143, 56, 0.22)' },
    Select: { optionSelectedBg: C.cream2, optionActiveBg: '#eef2f8', optionSelectedFontWeight: 700 },
    Form: { labelFontSize: 14, labelColor: C.ink, verticalLabelPadding: '0 0 6px', itemMarginBottom: 20 },
    Rate: { starColor: C.brass, starSize: 18 },
    Collapse: { headerPadding: '20px 4px', contentPadding: '0 4px 20px', headerBg: 'transparent', contentBg: 'transparent' },
    Drawer: { colorBgElevated: C.ink },
    FloatButton: { controlHeightLG: 56 },
    Image: { previewOperationColor: C.cream },
  },
}

/* Seções escuras (portfólio, avaliações, menu móvel). */
export const darkTheme: ThemeConfig = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: C.brass,
    colorText: C.cream,
    colorTextSecondary: 'rgba(245, 247, 251, 0.7)',
    colorBgContainer: C.ink2,
    colorBgElevated: C.ink2,
    colorBorder: 'rgba(255, 255, 255, 0.14)',
    colorBorderSecondary: 'rgba(255, 255, 255, 0.1)',
    colorBgMask: 'rgba(5, 10, 32, 0.9)',
  },
  components: {
    Button: {
      primaryColor: '#ffffff',
      defaultBg: 'transparent',
      defaultColor: C.cream,
      defaultBorderColor: 'rgba(245, 247, 251, 0.22)',
      defaultHoverBg: 'rgba(255, 255, 255, 0.06)',
      defaultHoverColor: C.cream,
      defaultHoverBorderColor: 'rgba(245, 247, 251, 0.6)',
      defaultActiveBg: 'rgba(255, 255, 255, 0.1)',
      defaultActiveColor: C.cream,
      defaultActiveBorderColor: C.cream,
    },
    Segmented: {
      trackBg: 'rgba(255, 255, 255, 0.06)',
      trackPadding: 4,
      itemColor: 'rgba(245, 247, 251, 0.72)',
      itemHoverColor: C.cream,
      itemHoverBg: 'rgba(255, 255, 255, 0.06)',
      itemActiveBg: 'rgba(255, 255, 255, 0.1)',
      itemSelectedBg: C.brass,
      itemSelectedColor: '#ffffff',
      controlHeightLG: 46,
    },
    Rate: { starColor: C.brassLight },
    Carousel: { colorBgContainer: C.brassLight, dotWidth: 10, dotHeight: 4, dotActiveWidth: 28 },
  },
}
