import { createContext } from 'react';

/** Tema, modo e cor de destaque escolhidos na página do design system (os exemplos releem os tokens quando mudam). */
export const DSContexto = createContext({ tema: 'escolar', modo: 'light', destaque: '' });
