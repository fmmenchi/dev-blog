import reactConfig from '@fmmenchi/eslint-config/react';
import nx from '@nx/eslint-plugin';

// The React lint set of every project that renders JSX: spread this file in place of
// `nx.configs['flat/react']`. The order matters — on ESLint 10 the Nx preset trims
// `react-hooks` to two rules, and the last one wins.
export default [...nx.configs['flat/react'], ...reactConfig];
