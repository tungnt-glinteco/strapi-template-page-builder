import { mergeConfig, type UserConfig } from 'vite';
import path from 'path';

export default (config: UserConfig) => {
    return mergeConfig(config, {
        resolve: {
            alias: {
                'styled-components': path.resolve(__dirname, '../../node_modules/styled-components'),
            },
            dedupe: [
                'react',
                'react-dom',
                'react-router-dom',
                'styled-components',
                '@strapi/design-system',
                '@strapi/icons',
                '@strapi/ui-primitives',
                '@strapi/strapi',
                '@strapi/admin',
                '@strapi/helper-plugin',
                '@strapi/utils'
            ],
        },
    });
};
