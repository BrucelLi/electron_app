const plugin = require('tailwindcss/plugin');

const colorConfig = {
  color: {
    primary: {
      50: '#ECF5FF',
      100: '#D9ECFF',
      200: '#C6E2FF',
      300: '#9FCEFF',
      400: '#79BBFF',
      500: '#409EFF',
      600: '#337ECC',
    },
    success: {
      50: '#F0F9EB',
      100: '#E1F3D8',
      200: '#D1EDC4',
      300: '#B3E09C',
      400: '#95D475',
      500: '#67C23A',
      600: '#529B2E',
    },
    warning: {
      50: '#FCF6EC',
      100: '#FAECD8',
      200: '#F8E3C5',
      300: '#F2D09D',
      400: '#EEBE77',
      500: '#E6A23C',
      600: '#B88230',
    },
    error: {
      50: '#FEF0F0',
      100: '#FDE2E2',
      200: '#FCD3D3',
      300: '#FAB5B5',
      400: '#F89898',
      500: '#F56C6C',
      600: '#C45656',
    },
    info: {
      50: '#F4F4F5',
      100: '#E9E9EB',
      200: '#DEDFE0',
      300: '#C7C9CC',
      400: '#B1B3B8',
      500: '#909399',
      600: '#73767A',
    },
    text: {
      primary: '#303133',
      regular: '#606266',
      secondary: '#909399',
      placeholder: '#A8ABB2',
      disabled: '#C0C4CC',
    },
    fill: {
      darker: '#E6E8EB',
      dark: '#EBEDF0',
      base: '#F0F2F5',
      light: '#F5F7FA',
      lighter: '#FAFAFA',
      extraLight: '#FAFCFF',
      blank: '#FFFFFF',
    },
    border: {
      darker: '#CDD0D6',
      dark: '#D4D7DE',
      base: '#DCDFE6',
      light: '#E4E7ED',
      lighter: '#EBEEF5',
      extraLight: '#F2F5FC',
    },
    background: {
      page: '#F2F3F5',
      base: '#FFFFFF',
      overlay: 'transparent',
      transparent: 'transparent',
    },
    mask: {
      base: 'rgba(255, 255, 255, 0.9)',
      extraLight: 'rgba(255, 255, 255, 0.3)',
    },
    overlay: {
      base: 'rgba(0, 0, 0, 0.8)',
      light: 'rgba(0, 0, 0, 0.7)',
      lighter: 'rgba(0, 0, 0, 0.5)',
    },
  },
};

const typographyConfig = {
  fontFamily: {
    base: ['Inter'],
  },
  fontSize: {
    'extra-small': '12px',
    small: '13px',
    base: '14px',
    medium: '16px',
    large: '18px',
    'extra-large': '20px',
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    bold: '700',
  },
  lineHeight: {
    'extra-small': '20px',
    small: '22px',
    base: '22px',
    medium: '24px',
    large: '26px',
    'extra-large': '28px',
  },
};

const themeConfig = {
  colorConfig,
  typographyConfig,
  screenConfig: {
    sm: '431px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
  uiDesignWidth: {
    pc: '1024px',
    phone: '431px',
  },
  borderRadiusConfig: {
    none: '0px',
    small: '2px',
    base: '4px',
    round: '20px',
    circle: '999px',
  },
  shadowConfig: {
    lighter: '0px 0px 6px 0px rgba(0, 0, 0, 0.12)',
    light: '0px 0px 12px 0px rgba(0, 0, 0, 0.12)',
    base: '0px 8px 20px 0px rgba(0, 0, 0, 0.08), 0px 12px 32px 4px rgba(0, 0, 0, 0.04)',
    dark: '0px 8px 16px -8px rgba(0, 0, 0, 0.16), 0px 12px 32px 0px rgba(0, 0, 0, 0.12), 0px 16px 48px 16px rgba(0, 0, 0, 0.08)',
  },
};

module.exports = {
  important: true,
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx,html}'],
  theme: {
    extend: {
      colors: {
        ...themeConfig.colorConfig.color,
        'vt-background': 'var(--color-background)',
        'vt-background-soft': 'var(--color-background-soft)',
        'vt-background-mute': 'var(--color-background-mute)',
        'vt-border': 'var(--color-border)',
        'vt-border-hover': 'var(--color-border-hover)',
        'vt-heading': 'var(--color-heading)',
        'vt-text': 'var(--color-text)',
        'vt-white': 'var(--vt-c-white)',
        'vt-white-soft': 'var(--vt-c-white-soft)',
        'vt-white-mute': 'var(--vt-c-white-mute)',
        'vt-black': 'var(--vt-c-black)',
        'vt-black-soft': 'var(--vt-c-black-soft)',
        'vt-black-mute': 'var(--vt-c-black-mute)',
        'vt-indigo': 'var(--vt-c-indigo)',
        'vt-divider-light-1': 'var(--vt-c-divider-light-1)',
        'vt-divider-light-2': 'var(--vt-c-divider-light-2)',
        'vt-divider-dark-1': 'var(--vt-c-divider-dark-1)',
        'vt-divider-dark-2': 'var(--vt-c-divider-dark-2)',
      },
      fontFamily: {
        ...themeConfig.typographyConfig.fontFamily,
      },
      fontSize: {
        ...themeConfig.typographyConfig.fontSize,
      },
      fontWeight: {
        ...themeConfig.typographyConfig.fontWeight,
      },
      lineHeight: {
        ...themeConfig.typographyConfig.lineHeight,
      },
      screens: {
        ...themeConfig.screenConfig,
      },
      spacing: {
        ...themeConfig.uiDesignWidth,
        'vt-section-gap': 'var(--section-gap)',
      },
      borderRadius: {
        ...themeConfig.borderRadiusConfig,
      },
      boxShadow: {
        ...themeConfig.shadowConfig,
      },
    },
  },
  plugins: [
    plugin((api) => {
      const { fontSize, fontWeight, lineHeight } = themeConfig.typographyConfig;
      const components = {};

      for (const [sizeKey, sizeVal] of Object.entries(fontSize)) {
        const lhVal = lineHeight[sizeKey];

        for (const [weightKey, weightVal] of Object.entries(fontWeight)) {
          components[`.t-${weightKey}-${sizeKey}`] = {
            fontSize: sizeVal,
            fontWeight: `${weightVal}`,
            lineHeight: lhVal,
          };
        }
      }

      api.addComponents(components);
    }),
  ],
};
