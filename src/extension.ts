import * as vscode from 'vscode';
import markdownItContainer from 'markdown-it-container';
import { full as emoji } from 'markdown-it-emoji';

export function activate(context: vscode.ExtensionContext) {
  return {
    extendMarkdownIt(md: any) {
      // Alert blocks
      md.use(markdownItContainer, 'alert', {
        validate: () => true,
        render: (tokens: any, idx: number) => {
          return tokens[idx].nesting === 1 ? '<div class="alert">' : '</div>';
        }
      });

      // Spoiler blocks
      md.use(markdownItContainer, 'spoiler', {
        marker: '?',
        validate: () => true,
        render: (tokens: any, idx: number) => {
          // Логика для скрытия/раскрытия
          return tokens[idx].nesting === 1 ? 
            '<div class="spoiler"><details><summary>' : 
            '</summary></details></div>';
        }
      });
	  
	  md.use(emoji);
	  
	  // Сохраняем оригинальный рендерер
	  const defaultRender = md.renderer.rules.fence;
	  
	  // Переопределяем рендерер для блоков кода
	  md.renderer.rules.fence = (tokens: any, idx: number, options: any, env: any, self: any) => {
        const token = tokens[idx];
        const language = token.info.trim();
        
        // Проверяем, является ли язык mermaid
        if (language === 'mermaid') {
          // Возвращаем div с классом mermaid для рендеринга
          return `<div class="mermaid">${token.content}</div>`;
        }
        
        // Для всех остальных языков используем стандартный рендеринг
        if (defaultRender) {
          return defaultRender(tokens, idx, options, env, self);
        }
        return self.renderToken(tokens, idx, options);
      };
      return md;
    }
  };
}
