const theme = {
    colors: {
        // Color Palettes
        'scrollbar-thumb-default': '#acafb8',
        // This section combines all the primitive and semantic color palettes
        Neutral: {
            'grey-0': '#ffffff',
            'grey-50': '#f7f8f9',
            'grey-200': '#acafb8',
            'grey-300': '#6f757f',
            'grey-400': '#36373b',
            'grey-500': '#202227',
            'alpha-500': '#1f2126'
        },
        Main: {
            'solar-50': '#fef9d1',
            'solar-100': '#e2d460',
            'solar-500': '#978e40',
            'solar-800': '#6D642D',
            'blue-50': '#fef9d1',
            'blue-100': '#e2d460',
            'blue-200': '#978e40'
        },
        Succes: { // Note: "Success" was misspelled as "Succes" in the source file
            'green-50': '#d8f7e0',
            'green-100': '#129c49',
            'green-200': '#068238'
        },
        Warning: {
            'orange-50': '#fff7da',
            'orange-100': '#ffc400',
            'orange-200': '#ffa927'
        },
        Danger: {
            'red-50': '#ffebea',
            'red-100': '#dd1f13',
            'red-200': '#b61208'
        },
        Brand: {
            'Light Mustard': '#2b3e23',
            Sapphire: '#fbec6b',
            purpleHeart: '#0f0f14'
        },


        // Component-Specific Colors
        Button: {
            'bg-button-primary-default': '#e2d460',
            'bg-button-primary-hover': '#978e40',
            'bg-button-primary-disable': '#fef9d1',
            'bg-button-secondary-default': '#ffffff',
            'bg-button-secondary-hover': '#f7f8f9',
            'bg-button-secondary-disable': '#f7f8f9',
            'bg-button-secondary-brand-default': '#ffffff',
            'bg-button-secondary-brand-hover': '#fef9d1',
            'bg-button-secondary-brand-disable': '#fef9d1',
            'bg-button-tertiary-default': '#ffffff',
            'bg-button-tertiary-hover': '#f7f8f9',
            'bg-button-tertiary-disable': '#ffffff',
            'bg-button-link-default': '#ffffff',
            'bg-button-link-hover': '#ffffff',
            'bg-button-link-disable': '#ffffff',
            'bg-button-error-default': '#dd1f13',
            'bg-button-error-hover': '#b61208',
            'bg-button-error-disable': '#ffebea',
            'bg-button-success-default': '#129c49',
            'bg-button-success-hover': '#068238',
            'bg-button-success-disable': '#d8f7e0',
            'bg-button-warning-default': '#ffc400',
            'bg-button-warning-hover': '#ffa927',
            'bg-button-warning-disable': '#fff7da',
            'bg-button-wireframe-default': '#e2e4e7',
            'bg-button-wireframe-hover': '#acafb8',
            'bg-button-wireframe-disable': '#f7f8f9'
        },
        Input: {
            'bg-input-default': '#f7f8f9',
            'bg-input-hover': '#acafb8',
            'bg-input-disabled': '#f7f8f9',
            'bg-input-focused': '#ffffff'
        },
        Checkbox: {
            'bg-checkbox-default': '#ffffff',
            'bg-checkbox-hover': '#fef9d1',
            'bg-checkbox-focused': '#ffffff',
            'bg-checkbox-disabled': '#e2e4e7',
            'bg-checkbox-checked': '#e2d460',
            'checkbox-icon-default': '#e2d460',
            'checkbox-icon-checked': '#ffffff',
            'checkbox-icon-disabled': '#e2e4e7'
        },
        List: {
            'bg-list-item-default': '#ffffff',
            'bg-list-item-hover': '#f7f8f9',
            'bg-list-item-focused': '#ffffff',
            'bg-list-item-disabled': '#ffffff'
        },
        Toggle: {
            'bg-toggle-default-on': '#e2d460',
            'bg-toggle-hover': '#e2d460',
            'bg-toggle-focused': '#e2d460',
            'bg-toggle-disabled': '#f7f8f9',
            'bg-toggle-default-off': '#e2e4e7',
            'bg-toggle-handle': '#0f0f14'
        },
        Badge: {
            'bg-badge-default-default': '#fef9d1',
            'bg-badge-success-default': '#d8f7e0',
            'bg-badge-warning-default': '#fff7da',
            'bg-badge-error-default': '#ffebea',
            'bg-badge-wireframe-default': '#e2e4e7',
            'bg-badge-default-hover': '#e2d460',
            'bg-badge-success-hover': '#129c49',
            'bg-badge-warning-hover': '#ffc400',
            'bg-badge-error-hover': '#dd1f13',
            'bg-badge-default-disabled': '#fef9d1',
            'bg-badge-default-focused': '#e2d460',
            'bg-badge-success-focused': '#129c49',
            'bg-badge-success-disabled': '#d8f7e0',
            'bg-badge-warning-focused': '#ffc400',
            'bg-badge-warning-disabled': '#fff7da',
            'bg-badge-error-focused': '#dd1f13',
            'bg-badge-error-disabled': '#ffebea',
            'bg-badge-wireframe-hover': '#acafb8',
            'bg-badge-wireframe-focused': '#acafb8',
            'bg-badge-wireframe-disabled': '#f7f8f9'
        },
        Tooltip: {
            'bg-tooltip-light': '#ffffff',
            'bg-tooltip-dark': '#36373b'
        },
        Progress: {
            'bg-progress-default': '#fef9d1',
            'bg-progress-filled': '#e2d460',
            'bg-progress-wireframe-default': '#e2e4e7',
            'bg-progress-wireframe-filled': '#acafb8',
            'progress-label': '#202227',
            'progress-value': '#e2d460',
            'progress-label-done': '#acafb8',
            'progress-label-current': '#e2d460',
            'progress-stroke-default': '#fef9d1',
            'progress-stroke-filled': '#e2d460'
        },
        Slider: {
            'bg-slider-default': '#fef9d1',
            'bg-slider-filled': '#e2d460',
            'bg-slider-handle-default': '#ffffff',
            'bg-slider-handle-hover': '#e2d460',
            'bg-slider-handle-focused': '#ffffff',
            'bg-slider-handle-disabled': '#ffffff',
            'bg-slider-default-disabled': '#e2e4e7',
            'slider-label-default': '#e2d460',
            'slider-label-disabled': '#acafb8',
            'bg-slider-filled-disabled': '#acafb8'
        },
        Text: {
            'text-on-dark': '#0f0f14',
            'text-on-light': '#202227',
            'text-main': '#e2d460',
            'text-disabled-light': '#ffffff',
            'text-disabled-dark': '#acafb8',
            'text-primary': '#202227',
            'text-secondary-dark': '#6f757f',
            'text-helper': '#6f757f',
            'text-error': '#dd1f13',
            'text-disabled': '#acafb8',
            'text-success': '#129c49',
            'text-warning': '#ffc400',
            'text-secondary-light': '#e2e4e7',
            'text-state': '#ffffff'
        },
        Icon: {
            'icon-on-color': '#0f0f14',
            'icon-on-light': '#202227',
            'icon-disabled-light': '#ffffff',
            'icon-disabled-dark': '#acafb8',
            'icon-primary': '#202227',
            'icon-secondary': '#6f757f',
            'icon-helper': '#6f757f',
            'icon-main': '#e2d460',
            'icon-error': '#dd1f13',
            'icon-success': '#129c49',
            'icon-warning': '#ffc400',
            'icon-disabled': '#acafb8',
            'icon-on-state': '#ffffff'
        },
        Shadow: {
            'shadow-1-default': '#1b1d22',
            'shadow-2-default': '#1b1d22',
            'shadow-primary-focused': '#fef9d1',
            'shadow-secondary-focused': '#f7f8f9',
            'shadow-brand-focused': '#fef9d1',
            'shadow-error-focused': '#ffebea',
            'shadow-success-focused': '#d8f7e0',
            'shadow-warning-focused': '#fff7da',
            'shadow-wireframe-focused': '#f7f8f9'
        },
        Stroke: {
            'stroke-btn-secondary': '#0f0f14',
            'stroke-btn-brand': '#e2d460',
            'stroke-input-default': '#e2e4e7',
            'stroke-input-focused': '#e2d460',
            'stroke-input-error': '#dd1f13',
            'stroke-input-hover': '#acafb8',
            'stroke-input-disabled': '#e2e4e7',
            'stroke-checkbox-focused': '#e2d460',
            'stroke-checkbox-default': '#f7f8f9',
            'stroke-checkbox-disabled': '#e2e4e7',
            'stroke-slider-handle': '#e2d460',
            'stroke-slider-disabled': '#acafb8',
            'stroke-divider-default': '#DCDFE4'
        }
    },
    fontSize: {
        '3xs': '0rem',
        '2xs': '0.625rem',
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.25rem',
        xl: '1.5rem',
        '2xl': '2rem',
        '3xl': '2.5rem',
        '4xl': '3rem'
    },
    fontFamily: {
        lexend: 'Lexend',
        roboto: 'Roboto'
    },
    boxShadow: {
        'Shadows/shadow-50': '0px 1px 1px 0px rgba(27,29,34,0.05), 0px 0px 1px 0px rgba(27,29,34,0.02)',
        'Shadows/shadow100': '0px 3px 4px 0px rgba(27,29,34,0.02), 0px 2px 4px 0px rgba(27,29,34,0.04), 0px 1px 2px 0px rgba(27,29,34,0.02), 0px 0px 2px 0px rgba(27,29,34,0.05)',
        'Shadows/shadow200': '0px 16px 16px 0px rgba(27,29,34,0.02), 0px 6px 8px 0px rgba(27,29,34,0.02), 0px 2px 4px 0px rgba(27,29,34,0.04), 0px 1px 2px 0px rgba(27,29,34,0.02), 0px 0px 2px 0px rgba(27,29,34,0.05)',
        'Shadows/shadow300': '0px 12px 15px 0px rgba(27,29,34,0.02), 0px 8px 8px 0px rgba(27,29,34,0.02), 0px 4px 4px 0px rgba(27,29,34,0.04), 0px 2px 2px 0px rgba(27,29,34,0.02), 0px 1px 2px 0px rgba(27,29,34,0.05)',
        'Shadows/shadow400': '0px 24px 30px 0px rgba(27,29,34,0.02), 0px 16px 16px 0px rgba(27,29,34,0.02), 0px 8px 8px 0px rgba(27,29,34,0.04), 0px 4px 4px 0px rgba(27,29,34,0.02), 0px 2px 4px 0px rgba(27,29,34,0.05)',
        'Shadows/shadow500': '0px 48px 60px 0px rgba(27,29,34,0.02), 0px 32px 32px 0px rgba(27,29,34,0.02), 0px 16px 16px 0px rgba(27,29,34,0.04), 0px 8px 8px 0px rgba(27,29,34,0.02), 0px 4px 8px 0px rgba(27,29,34,0.05)'
    },
    borderRadius: {
        'rounded-0': '0rem',
        'rounded-1': '0.0625rem',
        'rounded-2': '0.125rem',
        'rounded-3': '0.25rem',
        'rounded-4': '0.3125rem',
        'rounded-5': '0.375rem',
        'rounded-6': '0.4375rem',
        'rounded-7': '0.5rem',
        'rounded-8': '0.75rem',
        'rounded-9': '1rem',
        'rounded-10': '1.5625rem',
        'rounded-11': '62.4375rem'
    },
    Interface: {

    },
};
export default theme;