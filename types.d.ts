// Allow JSX without importing React in every file (React 17+ JSX transform)
declare module 'react/jsx-runtime' { 
  export const jsx: any; 
  export const jsxs: any; 
  export const Fragment: any; 
}
