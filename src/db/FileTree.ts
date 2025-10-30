import { v7 as uuid } from 'uuid';
import type { Ifile } from '../interface';

export const fileTree: Ifile = {
  id: uuid(),
  name: 'Vs Code Clone',
  isFolder: true,
  children: [
    {
      id: uuid(),
      name: 'node_modules',
      isFolder: true,
      children: [
        {
          id: uuid(),
          name: '.vite',
          isFolder: true,
          children: [
            {
              id: uuid(),
              name: 'javascript.jsx',
              isFolder: false,
              content: "console.log('javascript')",
            },
            {
              id: uuid(),
              name: 'react.tsx',
              isFolder: false,
              content: "console.log('react')",
            },
          ],
        },
        {
          id: uuid(),
          name: 'src',
          isFolder: true,
          children: [
            {
              id: uuid(),
              name: 'App.tsx',
              isFolder: false,
              content: "console.log('App')",
            },
            {
              id: uuid(),
              name: 'main.tsx',
              isFolder: false,
              content: "console.log('Main')",
            },
            {
              id: uuid(),
              name: 'components',
              isFolder: true,
              children: [
                {
                  id: uuid(),
                  name: 'button.tsx',
                  isFolder: false,
                  content: "console.log('button one')",
                },
                {
                  id: uuid(),
                  name: 'button.tsx',
                  isFolder: false,
                  content: "console.log('button two')",
                },
              ],
            },
          ],
        },
      ],
    },

    {
      id: uuid(),
      name: 'public',
      isFolder: true,
      children: [
        {
          id: uuid(),
          name: 'index.html',
          isFolder: false,
          content: `
          const obj = {
            name: "Vs Code Clone",
            version: "1.0.0",
            description: "A clone of Visual Studio Code"
          }`,
        },
      ],
    },
  ],
};
