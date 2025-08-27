const theme = createTheme({
    palette: {
        primary: {
            main: '#2E7D32', // PCIC Green
            light: '#4CAF50',
            dark: '#1B5E20',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#FFA726', // Orange accent
            light: '#FFB74D',
            dark: '#FF9800',
            contrastText: '#000000',
        },
        background: {
            default: '#f5f5f5',
            paper: '#ffffff',
        },
        text: {
            primary: '#333333',
            secondary: '#666666',
        },
    },
    typography: {
        fontFamily: [
            'Poppins',
            '"Helvetica Neue"',
            'Arial',
            'sans-serif',
        ].join(','),
        h1: {
            fontSize: '2.5rem',
            fontWeight: 600,
            lineHeight: 1.2,
        },
        h4: {
            fontSize: '1.75rem',
            fontWeight: 600,
            lineHeight: 1.3,
        },
        body1: {
            fontSize: '1rem',
            lineHeight: 1.6,
        },
        button: {
            fontWeight: 600,
        },
    },
    components: {
        // Customize Button component
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    padding: '12px 24px',
                    fontSize: '1rem',
                    fontWeight: 600,
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: '0 2px 8px rgba(46, 125, 50, 0.3)',
                    },
                },
                contained: {
                    '&:hover': {
                        boxShadow: '0 4px 12px rgba(46, 125, 50, 0.4)',
                    },
                },
            },
        },
        // Customize TextField component
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 8,
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#2E7D32',
                        },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#2E7D32',
                            borderWidth: 2,
                        },
                    },
                },
            },
        },
        // Customize Paper component
        MuiPaper: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                },
            },
        },
        // Global overrides
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    margin: 0,
                    padding: 0,
                    fontFamily: 'Poppins, "Helvetica Neue", Arial, sans-serif', // changed here
                },
                html: {
                    margin: 0,
                    padding: 0,
                    fontFamily: 'Poppins, "Helvetica Neue", Arial, sans-serif', // added here
                },
                '*': {
                    boxSizing: 'border-box',
                },
            },
        },
    },
    shape: {
        borderRadius: 8, // Global border radius
    },
    spacing: 8, // Base spacing unit (1 = 8px)
});

export default theme;