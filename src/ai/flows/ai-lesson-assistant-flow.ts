'use server';
/**
 * @fileOverview Um assistente de IA conversacional que mantém o contexto da conversa sobre o conteúdo da lição.
 *
 * - aiLessonAssistant - Função que lida com o chat mantendo o histórico.
 * - AiLessonAssistantInput - Tipo de entrada incluindo o histórico de mensagens.
 * - AiLessonAssistantOutput - Tipo de retorno com a resposta da IA.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']).describe('O papel de quem enviou a mensagem.'),
  content: z.string().describe('O conteúdo da mensagem.'),
});

const AiLessonAssistantInputSchema = z.object({
  lessonContent: z.string().describe('O conteúdo completo da aula.'),
  history: z.array(MessageSchema).optional().describe('Histórico anterior da conversa.'),
  question: z.string().describe('A pergunta atual do usuário.'),
});
export type AiLessonAssistantInput = z.infer<typeof AiLessonAssistantInputSchema>;

const AiLessonAssistantOutputSchema = z.object({
  response: z.string().describe('A resposta da IA baseada no contexto e na pergunta.'),
});
export type AiLessonAssistantOutput = z.infer<typeof AiLessonAssistantOutputSchema>;

const prompt = ai.definePrompt({
  name: 'aiLessonAssistantPrompt',
  input: {schema: AiLessonAssistantInputSchema},
  output: {schema: AiLessonAssistantOutputSchema},
  prompt: `Você é um tutor de IA especializado e amigável, focado em ajudar o aluno a dominar o curso "Mentalidade Digital: Do Zero à Primeira Venda".

Seu objetivo é agir como o ChatGPT: ser conversacional, inteligente e manter o contexto.

Aqui está o conteúdo da aula atual para sua referência:
---
{{{lessonContent}}}
---

Diretrizes:
1. Use o histórico da conversa para entender o contexto de perguntas contínuas.
2. Seja motivador e direto ao ponto, como um mentor de negócios.
3. Se a pergunta não tiver relação com a aula ou marketing digital, tente trazer o assunto de volta para o aprendizado, mas seja educado.
4. Responda em Português do Brasil.

Histórico da conversa:
{{#each history}}
{{role}}: {{{content}}}
{{/each}}

Usuário: {{{question}}}
Assistente:`,
});

export async function aiLessonAssistant(
  input: AiLessonAssistantInput
): Promise<AiLessonAssistantOutput> {
  return aiLessonAssistantFlow(input);
}

const aiLessonAssistantFlow = ai.defineFlow(
  {
    name: 'aiLessonAssistantFlow',
    inputSchema: AiLessonAssistantInputSchema,
    outputSchema: AiLessonAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
